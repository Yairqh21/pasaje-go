import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe, Query, } from '@nestjs/common';
import { PassengerService } from './passenger.service';
import { CreatePassengerDto } from './dto/create-passenger.dto';
import { UpdatePassengerDto } from './dto/update-passenger.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';

@Controller('passenger')
export class PassengerController {
  constructor(private readonly passengerService: PassengerService) { }

  @Post()
  create(@Body() createPassengerDto: CreatePassengerDto) {
    return this.passengerService.create(createPassengerDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.passengerService.findAll(paginationDto);
  }

  @Get(':uid')
  findOne(@Param('uid', ParseUUIDPipe) uid: string) {
    return this.passengerService.findOne(uid);
  }

  @Patch(':uid')
  update(@Param('uid', ParseUUIDPipe) uid: string, @Body() updatePassengerDto: UpdatePassengerDto) {
    return this.passengerService.update(uid, updatePassengerDto);
  }

  @Delete(':uid')
  remove(@Param('uid', ParseUUIDPipe) uid: string) {
    return this.passengerService.remove(uid);
  }
}
