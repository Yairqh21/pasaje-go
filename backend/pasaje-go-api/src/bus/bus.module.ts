import { Module } from '@nestjs/common';
import { BusesService } from './bus.service';
import { BusesController } from './bus.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Bus } from './entities/bus.entity';
import { SeatModule } from 'src/seat/seat.module';

@Module({
  controllers: [BusesController],
  providers: [BusesService],
    imports: [
      TypeOrmModule.forFeature([ Bus ]),
      SeatModule,
    ],
    exports:[
      TypeOrmModule,
      BusesService,
    ],
})
export class BusesModule {}
