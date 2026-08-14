import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { UpdateSeatDto } from './dto/update-seat.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Seat, SeatStatus } from './entities/seat.entity';
import { Repository } from 'typeorm';
import { Bus } from 'src/bus/entities/bus.entity';

@Injectable()
export class SeatsService {
  constructor(
    @InjectRepository(Seat)
    private readonly seatRepository: Repository<Seat>,

  ) { }

  async createSeatsForBus(bus: Bus): Promise<Seat[]> {
    const seats = [];
    const capacity = bus.capacity;

    for (let i = 1; i <= capacity; i++) {
      const seatNumber = `${i}`;
      seats.push(this.seatRepository.create({
        bus: bus,
        seatNumber: seatNumber,
        status: SeatStatus.AVAILABLE,
      }));
    }

    return this.seatRepository.save(seats);
  }


  // Actualizar estado del asiento
  async update(id: number, updateSeatDto: UpdateSeatDto) {
    const { status } = updateSeatDto;

    if (status && !['available', 'occupied'].includes(status)) {
      throw new BadRequestException(`Invalid status value: ${status}`);
    }

    const result = await this.seatRepository.update(id, status ? { status } : {});

    if (result.affected === 0) {
      throw new NotFoundException(`Seat with ID ${id} not found`);
    }

    return this.findOne(id);
  }

  async findOne(id: number) {
    const seat = await this.seatRepository.findOne({
      where: { id: id }, 
      relations: ['bus']
    });

    if (!seat) {
      throw new NotFoundException(`Seat with ID ${id} not found`);
    }

    return seat;
  }
}