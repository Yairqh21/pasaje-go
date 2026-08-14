import { Module } from '@nestjs/common';
import { RouteService } from './route.service';
import { RoutesController } from './route.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Route } from './entities/route.entity';

@Module({
  controllers: [RoutesController],
  providers: [RouteService],
  imports: [
    TypeOrmModule.forFeature([Route]),

  ],
  exports: [
    TypeOrmModule,
    RouteService
  ],
})
export class RoutesModule { }
