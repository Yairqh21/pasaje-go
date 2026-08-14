import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { SeedController } from './seed.controller';
import { CityModule } from 'src/city/city.module';
import { CompanyModule } from 'src/company/company.module';
import { BusesModule } from 'src/bus/bus.module';
import { RouterModule } from '@nestjs/core';

@Module({
  controllers: [SeedController],
  providers: [SeedService],
  imports: [
    // CityModule,
    // CompanyModule,
    // BusesModule,
    // RouterModule
  ],
})
export class SeedModule {}
