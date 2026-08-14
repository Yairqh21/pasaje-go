import { Module } from '@nestjs/common';
import { PassengerService } from './passenger.service';
import { PassengerController } from './passenger.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Passenger } from './entities/passenger.entity';

@Module({
  controllers: [PassengerController],
  providers: [PassengerService],
  imports: [
    TypeOrmModule.forFeature([Passenger]),
  ],
  exports: [PassengerService , TypeOrmModule],
})
export class PassengerModule {}
