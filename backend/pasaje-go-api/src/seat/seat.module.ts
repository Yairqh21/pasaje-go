import { Module } from '@nestjs/common';
import { SeatsService } from './seat.service';
import { SeatsController } from './seat.controller';
import { Seat } from './entities/seat.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TripModule } from 'src/trip/trip.module';
import { BookingModule } from 'src/booking/booking.module';

@Module({
  controllers: [SeatsController],
  providers: [SeatsService],
  imports: [
    TypeOrmModule.forFeature([Seat]),
    //TripModule,
    //BookingModule,

  ],
  exports: [
    TypeOrmModule,
    SeatsService,
  ]
})
export class SeatModule { }
