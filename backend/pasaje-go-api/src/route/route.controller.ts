import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';
import { RouteService } from './route.service';
import { CreateRouteDto } from './dto/create-route.dto';
import { UpdateRouteDto } from './dto/update-route.dto';
import { SearchRouteDto } from './dto/search-route.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { Route } from './entities/route.entity';
import { RouteResponseDto } from './dto/route-response.dto';
import { PaginatedResponseDto } from './dto/paginated-response.dto';

@Controller('routes')
export class RoutesController {
  constructor(private readonly routeService: RouteService) { }


  @Post()
  async create(@Body() createRouteDto: CreateRouteDto): Promise<Route> {
    return this.routeService.create(createRouteDto);
  }

  @Get()
  async findAll(
    @Query() filters: SearchRouteDto,
    @Query() paginationDto?: PaginationDto
  ): Promise<PaginatedResponseDto<RouteResponseDto>> {
    return this.routeService.findAll(filters, paginationDto);
  }

  @Get(':uid')
  async findOne(@Param('uid', ParseUUIDPipe) uid: string) {
    return this.routeService.findOne(uid);
  }

  @Patch(':uid')
  async update(
    @Param('uid', ParseUUIDPipe) uid: string,
    @Body() updateRouteDto: UpdateRouteDto
  ) {
    return this.routeService.update(uid, updateRouteDto);
  }

  @Delete(':uid')
  async remove(@Param('uid', ParseUUIDPipe) uid: string) {
    return this.routeService.remove(uid);
  }
}
