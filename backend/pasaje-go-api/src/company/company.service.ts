import { Injectable, NotFoundException, InternalServerErrorException, Logger, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { CreateCompanyRoutesDto } from './dto/create-company_routes.dto';
import { UpdateCompanyRoutesDto } from './dto/update-company-routes.dto';
import { CompanyRoutesResponseDto } from './dto/company-routes-response.dto';
import { Company } from './entities/company.entity';
import { CompanyRoutes } from './entities/company_routes.entity';
import { StautsGeneric } from 'src/common/enums/status-generic.enum';
import { PaginationDto } from 'src/common/dtos/pagination.dto';

@Injectable()
export class CompanyService {

  private readonly logger = new Logger(CompanyService.name);

  constructor(
    @InjectRepository(Company)
    private readonly companyRepository: Repository<Company>,

    @InjectRepository(CompanyRoutes)
    private readonly companyRoutesRepository: Repository<CompanyRoutes>,
  ) { }


  //Empresas

  //crea una empresa
  async create(createCompanyDto: CreateCompanyDto): Promise<Company> {
    try {
      const company = this.companyRepository.create(createCompanyDto);
      return await this.companyRepository.save(company);
    } catch (error) {
      this.logger.error(`Error creating company: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Error creating company');
    }
  }

  //lista todas las empresas
  async findAll(paginationDto?: PaginationDto): Promise<Company[]> {
    const { limit = 10, offset = 0 } = paginationDto || {};
    try {
      return this.companyRepository.find({
        take: limit,
        skip: offset,
        order: { createdAt: 'DESC' },
      });
    } catch (error) {
      this.logger.error(`Error fetching companies: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Error fetching companies');
    }
  }

  //busca una empresa
  async findOne(uid: string): Promise<Company> {
    const company = await this.companyRepository.findOne({
      where: { uid }
    });

    if (!company) {
      throw new NotFoundException(`Company with UID ${uid} not found`);
    }

    return company;

  }

  //actualiza una empresa
  async update(uid: string, updateCompanyDto: UpdateCompanyDto): Promise<Company> {

    const company = await this.companyRepository.preload({
      uid: uid, ...updateCompanyDto
    });
    if (!company) {
      throw new NotFoundException(`Company with UID ${uid} not found`);
    }

    try {
      return await this.companyRepository.save(company);
    } catch (error) {
      this.logger.error(`Error updating company: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Error updating company');
    }
  }

  //inactiva una empresa
  async remove(uid: string) {
    const company = await this.findOne(uid);
    try {
      company.status = StautsGeneric.INACTIVE;
      return await this.companyRepository.save(company);
    } catch (error) {
      this.logger.error(`Error removing company: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Error removing company');
    }
  }

  async softDelete(uid: string): Promise<Company> {
    const company = await this.findOne(uid);
    try {
      company.status = StautsGeneric.INACTIVE;
      return await this.companyRepository.save(company);
    } catch (error) {
      this.logger.error(`Error soft deleting company: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Error soft deleting company');
    }
  }

  //Rutas de la empresa

  // crea las rutas de la empresa
  async createCompanyRoutes(createRoutesDto: CreateCompanyRoutesDto): Promise<CompanyRoutes> {

    try {
      await this.findOne(createRoutesDto.companyUid);

      const existing = await this.companyRoutesRepository.findOne({
        where: {
          companyUid: { uid: createRoutesDto.companyUid },
          routeUid: { uid: createRoutesDto.routeUid },
        },
      });

      if (existing) {
        //mensaje generico para test
        throw new ConflictException('Esta empresa ya tiene registrada esta ruta');
      }

      const companyRoutes = this.companyRoutesRepository.create({
        ...createRoutesDto,
        companyUid: { uid: createRoutesDto.companyUid },
        routeUid: { uid: createRoutesDto.routeUid },
        status: StautsGeneric.ACTIVE,
      });

      return await this.companyRoutesRepository.save(companyRoutes);

    } catch (error) {
      this.logger.error(`Error creating company routes: ${error.message}`, error.stack);

      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException('Error creating company routes');
    }

  }


  //retorna todas las rutas de la empresa
  async findAllCompanyRoutes(
    paginationDto?: PaginationDto,
  ): Promise<CompanyRoutesResponseDto[]> {
    const { limit = 10, offset = 0 } = paginationDto || {};

    try {

      const companyRoutes = await this.companyRoutesRepository.find(
        {
          relations: [
            'routeUid',
            'routeUid.originUid',
            'routeUid.destinationUid'
          ],
          take: limit,
          skip: offset,
          order: { createdAt: 'DESC' },
        }
      );

      return this.mapToCompanyRoutesResponse(companyRoutes);
    } catch (error) {
      this.logger.error(`Error fetching company routes: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Error fetching company routes');
    }
  }

  async findCompanyRoutesByCompany(
    companyUid: string,
    paginationDto?: PaginationDto,
  ): Promise<CompanyRoutesResponseDto[]> {
    const { limit = 10, offset = 0 } = paginationDto || {};

    await this.findOne(companyUid);

    try {
      const companyRoutes = await this.companyRoutesRepository.find({
        where: { companyUidRef: companyUid },
        relations: [
          'routeUid',
          'routeUid.originUid',
          'routeUid.destinationUid'
        ],
        take: limit,
        skip: offset,
        order: { createdAt: 'DESC' },
      });
      return this.mapToCompanyRoutesResponse(companyRoutes);
    } catch (error) {
      this.logger.error(`Error fetching company routes: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Error fetching company routes');
    }

  }

  async findOneCompanyRoute(uid: string): Promise<CompanyRoutes> {
    try {
      const companyRoute = await this.companyRoutesRepository.findOne({
        where: { uid },
        relations: [
          'routeUid',
          'routeUid.originUid',
          'routeUid.destinationUid',
          'companyUid'],
      });

      if (!companyRoute) {
        throw new NotFoundException(
          `Company route with uid ${uid} not found`
        );
      }

      return companyRoute;
    } catch (error) {
      throw new InternalServerErrorException('Error finding company route');
    }
  }


  //actilizar rutas de la empresa
  async updateCompanyRoutes(
    uid: string,
    updateCompanyRoutesDto: UpdateCompanyRoutesDto
  ): Promise<CompanyRoutes> {

    const { companyUid, routeUid, ...rest } = updateCompanyRoutesDto;

    const companyRoute = await this.companyRoutesRepository.preload({
      uid,
      ...rest,
      companyUid: { uid: companyUid },
      routeUid: { uid: routeUid },
    });

    if (!companyRoute) {
      throw new NotFoundException(`Company route with uid ${uid} not found`);
    }

    try {
      return await this.companyRoutesRepository.save(companyRoute);
    } catch (error) {
      this.logger.error(`Error updating company routes: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Error updating company routes');
    }

  }

  //elimina rutas de la empresa
  async removeCompanyRoute(uid: string): Promise<void> {
    const companyRoute = await this.findOneCompanyRoute(uid);
    try {
      await this.companyRoutesRepository.remove(companyRoute);
    } catch (error) {
      this.logger.error(`Error removing company routes: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Error removing company routes');
    }
  }

  private mapToCompanyRoutesResponse(
    companyRoutes: CompanyRoutes[],
  ): CompanyRoutesResponseDto[] {
    return companyRoutes.map((route) => ({
      uid: route.uid,
      companyUid: route.companyUid?.uid,
      routeOrigin: route.routeUid?.originUid?.name || 'N/A',
      routeDestination: route.routeUid?.destinationUid?.name || 'N/A',
      stops: route.routeUid?.stops || [],
      travelTime: route.routeUid?.travelTime || 'N/A',
      basePrice: route.basePrice,
      status: route.status,
    }));
  }


}
