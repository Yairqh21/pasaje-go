import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
  ParseUUIDPipe,
} from '@nestjs/common';
// // //import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';

import { CompanyService } from './company.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { CreateCompanyRoutesDto } from './dto/create-company_routes.dto';
import { UpdateCompanyRoutesDto } from './dto/update-company-routes.dto';
import { CompanyRoutesResponseDto } from './dto/company-routes-response.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';


//@ApiTags('companies')
@Controller('companies')
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  // ==================== COMPANY ENDPOINTS ====================

  //({ summary: 'Create a new company' })
  // @ApiResponse({ status: 201, description: 'Company created successfully' })
  // @ApiResponse({ status: 400, description: 'Bad request' })
  @Post()
  create(@Body() createCompanyDto: CreateCompanyDto) {
    return this.companyService.create(createCompanyDto);
  }

  //({ summary: 'Get all companies' })
  // @ApiQuery({ name: 'limit', required: false, type: Number })
  // @ApiQuery({ name: 'offset', required: false, type: Number })
  // @ApiResponse({ status: 200, description: 'Companies retrieved successfully' })
  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.companyService.findAll(paginationDto);
  }

  //({ summary: 'Get company by UID' })
  // @ApiParam({ name: 'uid', description: 'Company unique identifier' })
  // @ApiResponse({ status: 200, description: 'Company found' })
  // @ApiResponse({ status: 404, description: 'Company not found' })
  @Get('one/:uid')
  findOne(@Param('uid', ParseUUIDPipe) uid: string) {
    return this.companyService.findOne(uid);
  }
  //({ summary: 'Update company' })
  // @ApiParam({ name: 'uid', description: 'Company unique identifier' })
  // @ApiResponse({ status: 200, description: 'Company updated successfully' })
  // @ApiResponse({ status: 404, description: 'Company not found' })
  @Patch(':uid')
  update(
    @Param('uid', ParseUUIDPipe) uid: string,
    @Body() updateCompanyDto: UpdateCompanyDto,
  ) {
    return this.companyService.update(uid, updateCompanyDto);
  }

  //({ summary: 'Delete company (hard delete)' })
  // @ApiParam({ name: 'uid', description: 'Company unique identifier' })
  // @ApiResponse({ status: 204, description: 'Company deleted successfully' })
  // @ApiResponse({ status: 404, description: 'Company not found' })
  @Delete(':uid')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('uid', ParseUUIDPipe) uid: string) {
    return this.companyService.remove(uid);
  }

  //({ summary: 'Deactivate company (soft delete)' })
  // @ApiParam({ name: 'uid', description: 'Company unique identifier' })
  // @ApiResponse({ status: 200, description: 'Company deactivated successfully' })
  // @ApiResponse({ status: 404, description: 'Company not found' })
  @Patch(':uid/deactivate')
  deactivate(@Param('uid', ParseUUIDPipe) uid: string) {
    return this.companyService.softDelete(uid);
  }

  // ==================== COMPANY ROUTES ENDPOINTS ====================

  //({ summary: 'Create a new company route' })
  // @ApiResponse({ status: 201, description: 'Company route created successfully' })
  // @ApiResponse({ status: 400, description: 'Bad request' })
  // @ApiResponse({ status: 404, description: 'Company not found' })
  @Post('routes')
  createCompanyRoutes(@Body() createRoutesDto: CreateCompanyRoutesDto) {
    return this.companyService.createCompanyRoutes(createRoutesDto);
  }

  
  //({ summary: 'Get all company routes' })
  // @ApiQuery({ name: 'limit', required: false, type: Number })
  // @ApiQuery({ name: 'offset', required: false, type: Number })
  // @ApiResponse({ status: 200, description: 'Routes retrieved successfully' })
  @Get('routes')
  findAllCompanyRoutes(
    @Query() paginationDto: PaginationDto,
  ): Promise<CompanyRoutesResponseDto[]> {
    console.log('leendo todas las rutas de la empresa');
    return this.companyService.findAllCompanyRoutes(paginationDto);
  }

  //({ summary: 'Get all routes for a specific company' })
  // @ApiParam({ name: 'uid', description: 'Company unique identifier' })
  // @ApiQuery({ name: 'limit', required: false, type: Number })
  // @ApiQuery({ name: 'offset', required: false, type: Number })
  // @ApiResponse({ status: 200, description: 'Company routes retrieved successfully' })
  // @ApiResponse({ status: 404, description: 'Company not found' })
  @Get(':uid/routes')
  findCompanyRoutesByCompany(
    @Param('uid', ParseUUIDPipe) uid: string,
    @Query() paginationDto: PaginationDto,
  ): Promise<CompanyRoutesResponseDto[]> {
    return this.companyService.findCompanyRoutesByCompany(uid, paginationDto);
  }

  //({ summary: 'Update company route' })
  // @ApiParam({ name: 'uid', description: 'Company route unique identifier' })
  // @ApiResponse({ status: 200, description: 'Company route updated successfully' })
  // @ApiResponse({ status: 404, description: 'Company route not found' })
  @Patch('routes/:uid')
  updateCompanyRoutes(
    @Param('uid', ParseUUIDPipe) uid: string,
    @Body() updateCompanyRoutesDto: UpdateCompanyRoutesDto,
  ) {
    return this.companyService.updateCompanyRoutes(uid, updateCompanyRoutesDto);
  }

  //({ summary: 'Delete company route' })
  // @ApiParam({ name: 'uid', description: 'Company route unique identifier' })
  // @ApiResponse({ status: 204, description: 'Company route deleted successfully' })
  // @ApiResponse({ status: 404, description: 'Company route not found' })
  @Delete('routes/:uid')
  @HttpCode(HttpStatus.NO_CONTENT)
  removeCompanyRoute(@Param('uid', ParseUUIDPipe) uid: string) {
    return this.companyService.removeCompanyRoute(uid);
  }
}