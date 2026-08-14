import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';

import { Booking } from './entities/booking.entity';
import { Seat } from '../seat/entities/seat.entity';
import { BookingItem } from './entities/booking-item.entity';
import { Trip } from '../trip/entities/trip.entity';
import { PaginationDto } from '../common/dtos/pagination.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { CreateBookingWithItemsDto } from './dto/create-booking-with-items.dto';
import { PassengerService } from '../passenger/passenger.service';
import { ResponseBookingDto } from './dto/response-booking.dto';
import { ResponseBookingListDto } from './dto/response-booking-list.dto';
import { CreateBookingItemDto } from './dto/create-booking_item.dto';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingService {
  private readonly logger = new Logger(BookingService.name);

  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,

    @InjectRepository(BookingItem)
    private readonly bookingItemRepository: Repository<BookingItem>,

    @InjectRepository(Trip)
    private readonly tripRepository: Repository<Trip>,

    private readonly dataSource: DataSource,
    private readonly passengerService: PassengerService,
  ) { }

  async create(createBookingWithItemsDto: CreateBookingWithItemsDto): Promise<ResponseBookingDto> {
    try {
      return await this.dataSource.transaction(async (manager) => {
        const { booking, items } = createBookingWithItemsDto;

        this.validateBookingItems(items);
        await this.validateSeatsAvailability(booking.tripUid, items, manager);

        const bookingEntity = await this.createBookingEntity(manager, booking);
        const bookingItems = await this.createBookingItems(manager, bookingEntity, items);
        const trip = await this.getTripWithDetails(booking.tripUid);

        return this.buildDetailedResponseDto(bookingEntity, bookingItems, trip);
      });
    } catch (error) {
      this.handleError('creating booking', error);
    }
  }

  async findAll(paginationDto: PaginationDto): Promise<ResponseBookingListDto[]> {
    const { limit = 10, offset = 0 } = paginationDto;

    try {
      const bookings = await this.bookingRepository.find({
        take: limit,
        skip: offset,
        relations: [
          'trip', 'trip.route',
          'trip.route.originUid',
          'trip.route.destinationUid',
          'trip.bus', 'trip.bus.company',
          'items'
        ],
        order: { createdAt: 'DESC' },
      });

      return bookings.map(booking => this.buildListResponseDto(booking));
    } catch (error) {
      this.handleError('fetching bookings', error);
    }
  }

  async findOne(uid: string): Promise<ResponseBookingDto> {
    try {
      const booking = await this.bookingRepository.findOne({
        where: { uid },
        relations: [
          'trip',
          'trip.route',
          'trip.route.originUid',
          'trip.route.destinationUid',
          'trip.bus',
          'trip.bus.company',
          'items',
          'items.passenger',
          'items.seat',
          'user'
        ],
      });

      if (!booking) {
        throw new NotFoundException(`Booking with UID ${uid} not found`);
      }

      return this.buildDetailedResponseDto(booking, booking.items, booking.trip);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      this.handleError('finding booking', error);
    }
  }

  async update(uid: string, updateBookingDto: UpdateBookingDto): Promise<void> {
    try {
      const result = await this.bookingRepository.update(uid, updateBookingDto);

      if (result.affected === 0) {
        throw new NotFoundException(`Booking with UID ${uid} not found`);
      }
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      this.handleError('updating booking', error);
    }
  }

  async remove(uid: string): Promise<void> {
    try {
      // Verificar que la reserva existe antes de cancelar
      const booking = await this.bookingRepository.findOne({ where: { uid } });

      if (!booking) {
        throw new NotFoundException(`Booking with UID ${uid} not found`);
      }

      if (booking.status === 'cancelled') {
        throw new BadRequestException('Booking is already cancelled');
      }

      const result = await this.bookingRepository.update(uid, {
        status: 'cancelled',
        // cancelledAt: new Date()
      });

      if (result.affected === 0) {
        throw new InternalServerErrorException('Failed to cancel booking');
      }
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      this.handleError('cancelling booking', error);
    }
  }

  async findByUser(
    userUid: string, paginationDto: PaginationDto
  ): Promise<ResponseBookingListDto[]> {
    const { limit = 10, offset = 0 } = paginationDto;

    try {
      const bookings = await this.bookingRepository.find({
        where: { user: { uid: userUid } },
        take: limit,
        skip: offset,
        relations: [
          'trip', 'trip.route',
          'trip.route.originUid',
          'trip.route.destinationUid',
          'trip.bus',
          'trip.bus.company', 'items'
        ],
        order: { createdAt: 'DESC' },
      });

      return bookings.map(booking => this.buildListResponseDto(booking));
    } catch (error) {
      this.handleError('fetching user bookings', error);
    }
  }

  async getAvailableSeats(tripUid: string): Promise<Seat[]> {
    try {
      const trip = await this.tripRepository.findOne({
        where: { uid: tripUid },
        relations: ['bus', 'bus.seats'],
      });

      if (!trip) {
        throw new NotFoundException(`Trip with UID ${tripUid} not found`);
      }

      const occupiedSeats = await this.bookingItemRepository.find({
        where: {
          booking: {
            trip: { uid: tripUid },
            status: 'reserved'
          }
        },
        relations: ['seat'],
      });

      const occupiedSeatIds = new Set(occupiedSeats.map(item => item.seat.id));

      return trip.bus.seats.filter(seat => !occupiedSeatIds.has(seat.id));
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      this.handleError('fetching available seats', error);
    }
  }

  async getTripWithDetails(tripUid: string): Promise<Trip> {
    try {
      const trip = await this.tripRepository.findOne({
        where: { uid: tripUid },
        relations: [
          'bus',
          'bus.company',
          'route',
          'route.originUid',
          'route.destinationUid',
        ],
      });

      if (!trip) {
        throw new NotFoundException(`Trip with UID ${tripUid} not found`);
      }

      return trip;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      this.handleError('fetching trip', error);
    }
  }

  // Metodos privados
  private validateBookingItems(items: CreateBookingItemDto[]): void {
    if (!items || items.length === 0) {
      throw new BadRequestException('Booking must have at least one item');
    }
  }

  private async validateSeatsAvailability(
    tripUid: string,
    items: CreateBookingItemDto[],
    manager?: EntityManager
  ): Promise<void> {
    const availableSeats = await this.getAvailableSeats(tripUid);
    const availableSeatIds = new Set(availableSeats.map(seat => seat.id));

    const unavailableSeats = items
      .map(item => Number(item.seatId))
      .filter(seatId => !availableSeatIds.has(seatId));

    if (unavailableSeats.length > 0) {
      throw new BadRequestException(
        `The following seats are not available: ${unavailableSeats.join(', ')}`
      );
    }
  }

  private async createBookingEntity(
    manager: EntityManager,
    bookingData: CreateBookingDto
  ): Promise<Booking> {
    const reservationCode = this.generateReservationCode();

    const bookingEntity = manager.create(Booking, {
      ...bookingData,
      user: bookingData.userUid ? { uid: bookingData.userUid } : null,
      trip: { uid: bookingData.tripUid },
      code: reservationCode,
    });

    return await manager.save(bookingEntity);
  }

  private async createBookingItems(
    manager: EntityManager,
    booking: Booking,
    items: CreateBookingItemDto[]
  ): Promise<BookingItem[]> {
    const bookingItems = await Promise.all(
      items.map(async (item) => {
        const passengerEntity = await this.passengerService.create(item.passenger);

        return manager.create(BookingItem, {
          booking,
          passenger: passengerEntity,
          seat: { id: Number(item.seatId) } as Seat,
          price: item.price,
          hasLuggage: item.hasLuggage,
          luggageFee: item.luggageFee,
        });
      })
    );

    return await manager.save(bookingItems);
  }

  private buildDetailedResponseDto(
    booking: Booking,
    items: BookingItem[],
    trip: Trip
  ): ResponseBookingDto {
    return plainToInstance(
      ResponseBookingDto,
      {
        ...booking,
        trip,
        items,
      },
      { excludeExtraneousValues: true }
    );
  }

  private buildListResponseDto(booking: Booking): ResponseBookingListDto {
    return plainToInstance(
      ResponseBookingListDto,
      booking,
      { excludeExtraneousValues: true }
    );
  }

  private generateReservationCode(): string {
    return Math.random().toString(36).substring(2, 9).toUpperCase();
  }

  private handleError(action: string, error: any): never {
    this.logger.error(`Error ${action}: ${error.message}`, error.stack);
    throw new InternalServerErrorException(`Error ${action}`);
  }
}