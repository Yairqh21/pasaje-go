import { Module } from "@nestjs/common";
import { Trip } from "./entities/trip.entity";
import { TypeOrmModule } from "@nestjs/typeorm";
import { TripController } from "./trip.controller";
import { TripService } from "./trip.service";
import { RoutesModule } from "src/route/route.module";
import { BusesModule } from "src/bus/bus.module";

@Module({
    controllers: [TripController],
    providers: [TripService],
    imports: [
        TypeOrmModule.forFeature([Trip]),
        RoutesModule,
        BusesModule,
    ],
    exports: [
        TypeOrmModule,
        TripService
    ],
})
export class TripModule { }