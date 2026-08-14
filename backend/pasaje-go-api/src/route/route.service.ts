import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { isUUID } from 'class-validator';
import { plainToInstance } from 'class-transformer';

import { Route } from './entities/route.entity';
import { CreateRouteDto } from './dto/create-route.dto';
import { UpdateRouteDto } from './dto/update-route.dto';
import { SearchRouteDto } from './dto/search-route.dto';
import { RouteResponseDto } from './dto/route-response.dto';
import { PaginatedResponseDto } from './dto/paginated-response.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';

@Injectable()
export class RouteService {
  constructor(
    @InjectRepository(Route)
    private readonly routeRepository: Repository<Route>,
  ) { }

  async create(createRouteDto: CreateRouteDto): Promise<Route> {
    const { originUid, destinationUid, ...rest } = createRouteDto;

    try {
      const route = this.routeRepository.create({
        originUid: { uid: originUid },
        destinationUid: { uid: destinationUid },
        ...rest,
      });

      return await this.routeRepository.save(route);
    } catch (error) {
      throw new InternalServerErrorException(
        `Failed to create route: ${error.message}`,
      );
    }
  }

  async findAll(
    searchRoute: SearchRouteDto,
    paginationDto?: PaginationDto
  ): Promise<PaginatedResponseDto<RouteResponseDto>> {
    const { origin, destination, departureTime, shift } = searchRoute;
    const { limit = 10, offset = 0 } = paginationDto || {};

    const page = Math.floor(offset / limit) + 1;

    const query = this.routeRepository
      .createQueryBuilder('route')
      .leftJoinAndSelect('route.trip', 'trip')
      .leftJoinAndSelect('trip.bus', 'bus')
      .leftJoinAndSelect('route.companyRoutes', 'companyRoutes')
      //.leftJoinAndSelect('companyRoutes.companyUid', 'company')
      .leftJoinAndSelect('bus.company', 'company')
      .leftJoinAndSelect('route.originUid', 'origin')
      .leftJoinAndSelect('route.destinationUid', 'destination');
    //filtros dinámicos
    this.applyOriginFilter(query, origin);
    this.applyDestinationFilter(query, destination);
    this.applyDepartureTimeFilter(query, departureTime);

    if (shift) {
      query.andWhere('trip.shift = :shift', { shift });
    }

    query.skip(offset).take(limit);

    const [routes] = await query.getManyAndCount();

    if (!routes.length) {
      throw new NotFoundException('No se encontraron rutas disponibles');
    }

    const flattenedRoutes = routes.flatMap(route =>
      route.trip.map(trip => ({
        ...route,
        trip: [trip],
        company: trip.bus?.company || null
      }))
    );

    const transformedData = plainToInstance(RouteResponseDto, flattenedRoutes, {
      excludeExtraneousValues: true,
    });

    return {
      data: transformedData,
      total: transformedData.length,
      page,
      limit,
      totalPages: Math.ceil(transformedData.length / limit),
    };

  }

  async findOne(uid: string): Promise<RouteResponseDto> {
    if (!isUUID(uid)) {
      throw new NotFoundException('Invalid route UID format');
    }

    try {
      const route = await this.routeRepository.findOne({
        where: { uid },
        relations: [
          'trip',
          'trip.bus',
          'companyRoutes',
          'companyRoutes.companyUid',
          'originUid',
          'destinationUid',
        ],
      });

      if (!route) {
        throw new NotFoundException(`Route with UID ${uid} not found`);
      }

      return plainToInstance(RouteResponseDto, route, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      throw new InternalServerErrorException(
        `Error finding route: ${error.message}`,
      );
    }
  }


  async update(uid: string, updateRouteDto: UpdateRouteDto): Promise<Route> {
    const { originUid, destinationUid, ...rest } = updateRouteDto;

    await this.findOne(uid);

    try {
      const updateData = {
        originUid: originUid ? { uid: originUid } : undefined,
        destinationUid: destinationUid ? { uid: destinationUid } : undefined,
        ...rest,
      };

      await this.routeRepository.update(uid, updateData);
      return await this.routeRepository.findOneBy({ uid });
    } catch (error) {
      throw new InternalServerErrorException(
        `Error updating route: ${error.message}`,
      );
    }
  }

  async remove(uid: string): Promise<string> {
    await this.findOne(uid); // Verifica existencia

    try {
      await this.routeRepository.delete(uid);
      return `Route with UID ${uid} has been removed`;
    } catch (error) {
      throw new InternalServerErrorException(
        `Error removing route: ${error.message}`,
      );
    }
  }

  //privados

  private applyOriginFilter(query: any, origin: string): void {
    if (isUUID(origin)) {
      query.andWhere('origin.uid = :origin', { origin });
    } else {
      query.andWhere('origin.name ILIKE :originName', {
        originName: `%${origin}%`
      });
    }
  }

  private applyDestinationFilter(query: any, destination: string): void {
    if (isUUID(destination)) {
      query.andWhere('destination.uid = :destination', { destination });
    } else {
      query.andWhere('destination.name ILIKE :destName', {
        destName: `%${destination}%`
      });
    }
  }

  private applyDepartureTimeFilter(query: any, departureTime: string): void {
    query.andWhere('DATE(trip.departureTime) = DATE(:departureTime)', {
      departureTime
    });
  }

}

