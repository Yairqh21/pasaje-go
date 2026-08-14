import { Repository } from 'typeorm';
import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Trip } from './entities/trip.entity';
import { CreateTripDto } from './dto/create-trip.dto';
import { UpdateTripDto } from './dto/update-trip.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { TripResponseDto } from './dto/trip-response.dto';
import { Route } from 'src/route/entities/route.entity';
import { Bus } from 'src/bus/entities/bus.entity';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class TripService {
  constructor(
    @InjectRepository(Trip)
    private readonly tripRepository: Repository<Trip>,

    @InjectRepository(Route)
    private readonly routeRepository: Repository<Route>,

    @InjectRepository(Bus)
    private readonly busRepository: Repository<Bus>,
  ) { }


  async create(createTripDto: CreateTripDto): Promise<Trip> {
    const { route, bus, ...tripData } = createTripDto;

    try {
      const routeEntity = await this.routeRepository.findOneBy({ uid: route });
      const busEntity = await this.busRepository.findOneBy({ uid: bus });

      if (!routeEntity) throw new NotFoundException(`Route ${route} not found`);
      if (!busEntity) throw new NotFoundException(`Bus ${bus} not found`);

      const newTrip = this.tripRepository.create({
        ...tripData,
        route: routeEntity,
        bus: busEntity,
      });

      const savedTrip = await this.tripRepository.save(newTrip);

      return savedTrip;
    } catch (error) {
      throw new InternalServerErrorException('Error creating trip');
    }
  }

  async update(uid: string, updateTripDto: UpdateTripDto): Promise<Trip> {
    const { route, bus, ...tripData } = updateTripDto;

    try {
      const existingTrip = await this.tripRepository.findOne({
        where: { uid },
        relations: ['route', 'bus'],
      });

      if (!existingTrip) throw new NotFoundException(`Trip ${uid} not found`);

      const routeEntity = route
        ? await this.routeRepository.findOneBy({ uid: route })
        : existingTrip.route;

      const busEntity = bus
        ? await this.busRepository.findOneBy({ uid: bus })
        : existingTrip.bus;

      const updatedTrip = this.tripRepository.merge(existingTrip, {
        ...tripData,
        route: routeEntity,
        bus: busEntity,
      });

      const savedTrip = await this.tripRepository.save(updatedTrip);

      return savedTrip;
    } catch (error) {
      throw new InternalServerErrorException('Error updating trip');
    }
  }

  async findAll(paginationDto?: PaginationDto): Promise<TripResponseDto[]> {
    const { limit = 10, offset = 0 } = paginationDto || {};

    try {
      const trips = await this.tripRepository.find({
        take: limit,
        skip: offset,
        relations: [
          'route',
          'bus',
        ],
        order: { createdAt: 'DESC' },
      });

      return trips.map((trip) =>
        plainToInstance(TripResponseDto,
          trip, { excludeExtraneousValues: true }),
      );
    } catch (error) {
      throw new InternalServerErrorException('Error fetching trips');
    }
  }

  async findOne(uid: string): Promise<TripResponseDto> {
    try {
      const trip = await this.tripRepository.findOne({
        where: { uid },
        relations: [
          'route',
          'bus',
        ],
      });

      if (!trip) throw new NotFoundException(`Trip with UID ${uid} not found`);

      return plainToInstance(TripResponseDto,
        trip, { excludeExtraneousValues: true });

    } catch (error) {
      throw new InternalServerErrorException('Error finding trip');
    }
  }

  async remove(uid: string): Promise<string> {
    try {
      const trip = await this.tripRepository.findOneBy({ uid });
      if (!trip) throw new NotFoundException(`Trip ${uid} not found`);

      await this.tripRepository.remove(trip);
      return `Trip with UID ${uid} has been removed`;
    } catch (error) {
      throw new InternalServerErrorException('Error removing trip');
    }
  }
}
