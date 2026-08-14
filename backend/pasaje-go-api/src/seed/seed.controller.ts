import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SeedService } from './seed.service';

@Controller('seed')
export class SeedController {
  constructor(private readonly seedService: SeedService) {}

  @Post()
  create(@Body() createSeedDto: any) {
   // return this.seedService.create(createSeedDto);
    return 'Seed creation logic not implemented yet.';
  }
}
