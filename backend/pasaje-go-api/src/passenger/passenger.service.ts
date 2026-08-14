import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreatePassengerDto } from './dto/create-passenger.dto';
import { UpdatePassengerDto } from './dto/update-passenger.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Passenger } from './entities/passenger.entity';
import { PassengerResponse } from './dto/passenger-response.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';

@Injectable()
export class PassengerService {
  constructor(
    @InjectRepository(Passenger)
    private readonly passengerRepository: Repository<Passenger>,
  ) { }

  async create(createPassengerDto: CreatePassengerDto): Promise<PassengerResponse> {

    const { userUid, ...passengerData } = createPassengerDto;

    try {
      const passenger = this.passengerRepository.create({
        ...passengerData,
        user: userUid ? { uid: userUid } : null,
      });

      const savedPassenger = await this.passengerRepository.save(passenger);
      return this.mapToPassengerResponse(savedPassenger);
    } catch (error) {
      throw new InternalServerErrorException('Error creating passenger: ' + error.message);
    }
  }

  async findAll(paginationDto?: PaginationDto): Promise<PassengerResponse[]> {
    const { limit = 10, offset = 0 } = paginationDto || {};
    try {
      const passengers = await this.passengerRepository.find({
        take: limit,
        skip: offset,
        order: { createdAt: 'DESC' },
      });

      return passengers.map(p => this.mapToPassengerResponse(p));
    } catch (error) {
      throw new InternalServerErrorException('Error fetching passengers: ' + error.message);
    }
  }

  async findOne(uid: string): Promise<PassengerResponse> {
    const passenger = await this.passengerRepository.findOne({ where: { uid } });

    if (!passenger) {
      throw new NotFoundException(`Passenger with UID ${uid} not found`);
    }

    return this.mapToPassengerResponse(passenger);
  }

  async update(uid: string, updatePassengerDto: UpdatePassengerDto): Promise<PassengerResponse> {
    const passenger = await this.passengerRepository.preload({
      uid,
      ...updatePassengerDto,
    });

    if (!passenger) {
      throw new NotFoundException(`Passenger with UID ${uid} not found`);
    }

    try {
      const savedPassenger = await this.passengerRepository.save(passenger);
      return this.mapToPassengerResponse(savedPassenger);
    } catch (error) {
      throw new InternalServerErrorException('Error updating passenger: ' + error.message);
    }
  }

  async remove(uid: string): Promise<string> {
    const passenger = await this.passengerRepository.findOne({ where: { uid } });
    if (!passenger) {
      throw new NotFoundException(`Passenger with UID ${uid} not found`);
    }

    try {
      await this.passengerRepository.delete(uid);
      return `Passenger with UID ${uid} has been removed`;
    } catch (error) {
      throw new InternalServerErrorException('Error removing passenger: ' + error.message);
    }
  }


  private mapToPassengerResponse(passenger: Passenger): PassengerResponse {
    return {
      uid: passenger.uid,
      documentType: passenger.documentType,
      documentNumber: passenger.documentNumber,
      country: passenger.country,
      firstName: passenger.firstName,
      lastName: passenger.lastName,
      birthDate: passenger.birthDate,
      email: passenger.email,
      phone: passenger.phone,
    };
  }
}
