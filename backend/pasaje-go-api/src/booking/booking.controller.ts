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
  HttpCode,
  HttpStatus
} from '@nestjs/common';
import { BookingService } from './booking.service';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { PaginationDto } from '../common/dtos/pagination.dto';
import { CreateBookingWithItemsDto } from './dto/create-booking-with-items.dto';
import { ResponseBookingDto } from './dto/response-booking.dto';
import { ResponseBookingListDto } from './dto/response-booking-list.dto';

@Controller('booking')
export class BookingController {
  constructor(private readonly bookingService: BookingService) { }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() createBookingItemsDto: CreateBookingWithItemsDto
  ): Promise<ResponseBookingDto> {
    return this.bookingService.create(createBookingItemsDto);
  }

  @Get()
  async findAll(
    @Query() paginationDto: PaginationDto
  ): Promise<ResponseBookingListDto[]> {
    return this.bookingService.findAll(paginationDto);
  }

  @Get('user/:userUid')
  async findByUser(
    @Param('userUid', ParseUUIDPipe) userUid: string,
    @Query() paginationDto: PaginationDto
  ): Promise<ResponseBookingListDto[]> {
    return this.bookingService.findByUser(userUid, paginationDto);
  }

  @Get('trips/:uid')
  async getTrip(@Param('uid', ParseUUIDPipe) uid: string) {
    return this.bookingService.getTripWithDetails(uid);
  }

  @Get('trips/:uid/available-seats')
  async getAvailableSeats(@Param('uid', ParseUUIDPipe) uid: string) {
    return this.bookingService.getAvailableSeats(uid);
  }

  @Get(':uid')
  async findOne(
    @Param('uid', ParseUUIDPipe) uid: string
  ): Promise<ResponseBookingDto> {
    return this.bookingService.findOne(uid);
  }

  @Patch(':uid')
  @HttpCode(HttpStatus.NO_CONTENT)
  async update(
    @Param('uid', ParseUUIDPipe) uid: string,
    @Body() updateBookingDto: UpdateBookingDto
  ): Promise<void> {
    return this.bookingService.update(uid, updateBookingDto);
  }

  @Delete(':uid')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('uid', ParseUUIDPipe) uid: string): Promise<void> {
    return this.bookingService.remove(uid);
  }
}