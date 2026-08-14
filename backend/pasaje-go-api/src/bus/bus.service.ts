import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  Logger,
  Inject,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, DataSource } from "typeorm";
import { isUUID } from "class-validator";

import { UpdateBusDto } from "./dto/update-bus.dto";
import { PaginationDto } from "src/common/dtos/pagination.dto";
import { CreateBusDto } from "./dto/create-bus.dto";
import { SeatsService } from "src/seat/seat.service";
import { Bus } from "./entities/bus.entity";
import { BusResponseDto } from "./dto/bus-response.dto";
import { BusQueryDto } from "./dto/bus-query.dto";

@Injectable()
export class BusesService {
  private readonly logger = new Logger(BusesService.name);

  constructor(
    @InjectRepository(Bus)
    private readonly busRepository: Repository<Bus>,
    private readonly seatsService: SeatsService,
    private readonly dataSource: DataSource,
  ) { }

  async create(createBusDto: CreateBusDto): Promise<BusResponseDto> {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const { company, ...busData } = createBusDto;

      // Validar si ya existe el bus por placa
      await this.validateExistingBus(createBusDto.licensePlate);

      const bus = this.busRepository.create({
        ...busData,
        company: { uid: company },
      });

      const savedBus = await queryRunner.manager.save(bus);
      await this.seatsService.createSeatsForBus(savedBus);

      await queryRunner.commitTransaction();

      return this.mapToResponseDto(savedBus);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      this.handleDBExceptions(error);
    } finally {
      await queryRunner.release();
    }
  }

  async findAll(paginationDto: PaginationDto, queryDto?: BusQueryDto): Promise<BusResponseDto[]> {
    
    try {

      const { limit = 10, offset = 0 } = paginationDto;
      const queryBuilder = this.busRepository
        .createQueryBuilder('bus')
        .leftJoinAndSelect('bus.seats', 'seats')
        .leftJoinAndSelect('bus.company', 'company')
        .take(limit)
        .skip(offset);

      // Aplicar filtros dinámicos
      if (queryDto?.status) {
        queryBuilder.andWhere('bus.status = :status', { status: queryDto.status });
      }

      if (queryDto?.company) {
        queryBuilder.andWhere('company.uid = :companyId', { companyId: queryDto.company });
      }

      const buses = await queryBuilder.getMany();
      const result = buses.map(bus => this.mapToResponseDto(bus));

      return result;
    } catch (error) {
      this.logger.error(`Error finding buses: ${error.message}`);
      throw new InternalServerErrorException('Error retrieving buses');
    }
  }

  async findOne(term: string): Promise<BusResponseDto> {

    try {

      const queryBuilder = this.busRepository
        .createQueryBuilder('bus')
        .leftJoinAndSelect('bus.seats', 'seats')
        .leftJoinAndSelect('bus.company', 'company');

      if (isUUID(term)) {
        queryBuilder.where('bus.uid = :uid', { uid: term });
      } else {
        queryBuilder.where('bus.licensePlate = :licensePlate', { licensePlate: term });
      }

      const bus = await queryBuilder.getOne();

      if (!bus) {
        throw new NotFoundException(`Bus with term ${term} not found`);
      }

      const result = this.mapToResponseDto(bus);

      return result;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      this.logger.error(`Error finding bus ${term}: ${error.message}`);
      throw new InternalServerErrorException('Error retrieving bus');
    }
  }

  async update(id: string, updateBusDto: UpdateBusDto): Promise<BusResponseDto> {
    try {
      const existingBus = await this.busRepository.findOne({
        where: { uid: id },
        relations: ['seats', 'company'],
      });

      if (!existingBus) {
        throw new NotFoundException(`Bus with ID ${id} not found`);
      }

      // Validar si se cambia la placa
      if (updateBusDto.licensePlate && updateBusDto.licensePlate !== existingBus.licensePlate) {
        await this.validateExistingBus(updateBusDto.licensePlate);
      }

      const updateData: any = { ...updateBusDto };

      if (updateBusDto.company) {
        updateData.company = { uid: updateBusDto.company };
      }

      const updatedBus = await this.busRepository.preload({
        uid: id,
        ...updateData,
      });

      const savedBus = await this.busRepository.save(updatedBus);

      return this.mapToResponseDto(savedBus);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      this.handleDBExceptions(error);
    }
  }

  async remove(id: string): Promise<BusResponseDto> {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const bus = await this.busRepository.findOne({
        where: { uid: id },
        relations: ['seats'],
      });

      if (!bus) {
        throw new NotFoundException(`Bus with ID ${id} not found`);
      }

      // Soft delete cambiando status
      bus.status = 'inoperative';
      const updatedBus = await queryRunner.manager.save(bus);

      await queryRunner.commitTransaction();

      return this.mapToResponseDto(updatedBus);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      if (error instanceof NotFoundException) throw error;
      this.handleDBExceptions(error);
    } finally {
      await queryRunner.release();
    }
  }

  private async validateExistingBus(licensePlate: string): Promise<void> {
    const existingBus = await this.busRepository.findOne({
      where: { licensePlate },
    });

    if (existingBus) {
      throw new BadRequestException(`Bus with license plate ${licensePlate} already exists`);
    }
  }

  private mapToResponseDto(bus: Bus): BusResponseDto {
    const { seats, company, ...busData } = bus;

    return {
      ...busData,
      seats: seats?.map(seat => {
        return { id: seat.id, seatNumber: seat.seatNumber, status: seat.status };
      }) || [],
      companyName: company?.name || null,
      companyUid: company?.uid || null,
    };
  }

  private handleDBExceptions(error: any): never {
    this.logger.error(`Database error: ${error.message}`, error.stack);

    if (error.code === '23505') {
      throw new BadRequestException(error.detail);
    }

    if (error.code === '23503') {
      throw new BadRequestException('Referenced entity not found');
    }

    throw new InternalServerErrorException('Unexpected error, check server logs');
  }
}