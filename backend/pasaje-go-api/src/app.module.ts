import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from './auth/auth.module';
import { RoutesModule } from './route/route.module';
import { SeedModule } from './seed/seed.module';
import { SeatModule } from './seat/seat.module';
import { BookingModule } from './booking/booking.module';
import { BusesModule } from './bus/bus.module';
import { TripModule } from './trip/trip.module';
import { CommonModule } from './common/common.module';
import { CompanyModule } from './company/company.module';
import { CityModule } from './city/city.module';
import { PassengerModule } from './passenger/passenger.module';
import { UsersModule } from './users/users.module';


@Module({
  imports: [

    ConfigModule.forRoot(),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: +process.env.DB_PORT,
      database: process.env.DB_NAME,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      autoLoadEntities: true,
      synchronize: true,
    }),

    CommonModule,

    AuthModule, 
    
    RoutesModule, 
    
    SeedModule, 
    
    TripModule, 
    
    BusesModule, 
    
    SeatModule, 
    
    BookingModule, 
    
    CompanyModule, 
    
    CityModule, 
    
    PassengerModule, UsersModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
