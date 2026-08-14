import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Post,
  Param,
  ParseUUIDPipe,
  Query,
} from '@nestjs/common';
import { TripService } from './trip.service';
import { UpdateTripDto } from './dto/update-trip.dto';
import { CreateTripDto } from './dto/create-trip.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';

@Controller('trip')
export class TripController {
  constructor(private readonly tripService: TripService) {}

  @Post()
  create(@Body() createTripDto: CreateTripDto) {
    return this.tripService.create(createTripDto);
  }

  @Patch(':uid')
  update(
    @Param('uid', ParseUUIDPipe) uid: string,
    @Body() updateTripDto: UpdateTripDto,
  ) {
    return this.tripService.update(uid, updateTripDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.tripService.findAll(paginationDto);
  }

  @Get(':uid')
  findOne(@Param('uid', ParseUUIDPipe) uid: string) {
    return this.tripService.findOne(uid);
  }

  @Delete(':uid')
  remove(@Param('uid', ParseUUIDPipe) uid: string) {
    return this.tripService.remove(uid);
  }
}
