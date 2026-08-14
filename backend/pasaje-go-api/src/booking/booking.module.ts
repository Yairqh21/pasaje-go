import { Module } from '@nestjs/common';
import { BookingService } from './booking.service';
import { BookingController } from './booking.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity';
import { AuthModule } from 'src/auth/auth.module';
import { RoutesModule } from 'src/route/route.module';
import { SeatModule } from 'src/seat/seat.module';
import { BookingItem } from './entities/booking-item.entity';
import { PassengerService } from 'src/passenger/passenger.service';
import { PassengerModule } from 'src/passenger/passenger.module';
import { TripModule } from 'src/trip/trip.module';

@Module({
  controllers: [BookingController],
  providers: [BookingService],
  imports: [
    TypeOrmModule.forFeature([Booking, BookingItem]),

    AuthModule,
    RoutesModule,
    PassengerModule,
    SeatModule,
    TripModule,
    
  ],
  exports: [
    TypeOrmModule,
    BookingService
  ]
})
export class BookingModule { }
