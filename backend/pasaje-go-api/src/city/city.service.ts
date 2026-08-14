import { Injectable } from '@nestjs/common';
import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { City } from './entities/city.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CityService {

  constructor(
    @InjectRepository(City)
    private readonly cityRepository: Repository<City>,
  ) { }

  async create(createCityDto: CreateCityDto): Promise<City> {
    return this.cityRepository.save(createCityDto);
  }

  async findAll(): Promise<City[]> {
    return await this.cityRepository.find();
  }

  async findOne(uid: string): Promise<City> {
    return await this.cityRepository.findOneBy({ uid });
  }

  async update(uid: string, updateCityDto: UpdateCityDto): Promise<City> {
    return await this.cityRepository.preload({ uid: uid, ...updateCityDto });
  }

  async remove(uid: string): Promise<any> {
    return await this.cityRepository.delete(uid);
  }
}
