import { Injectable } from '@nestjs/common';
import { BusesService } from 'src/bus/bus.service';
import { CityService } from '../city/city.service';
import { CompanyService } from 'src/company/company.service';
import { DataSource } from 'typeorm';
import { RouteService } from 'src/route/route.service';
import { cities, companies, buses, routes } from './data/seed.data';
import { Company } from 'src/company/entities/company.entity';

@Injectable()
export class SeedService {
  // constructor(
  //   private readonly cityService: CityService,
  //   private readonly busesService: BusesService,
  //   private readonly companyService: CompanyService,
  //   private readonly routeService: RouteService,
  //   private readonly dataSource: DataSource
  // ) {}

  // async createSeed() {
  //   try {
  //     // 1. Insertar ciudades
  //     const cityEntities = await Promise.all(
  //       cities.map((city) => this.cityService.create(city))
  //     );

  //     // 2. Insertar compañías
  //     const companyEntities = await Promise.all(
  //       companies.map((company) => this.companyService.create(company))
  //     );

  //     // 3. Insertar buses por cada compañía
  //     await Promise.all(
  //       companyEntities.map((company) =>
  //         Promise.all(
  //           buses.map((bus) =>
  //             this.busesService.create({ ...bus, company: company.uid })
  //           )
  //         )
  //       )
  //     );

  //     // 4. Insertar rutas con mapeo de ciudades y compañías
  //     await Promise.all(
  //       routes.map((route) => {
  //         const origin = cityEntities.find((c) => c.name === route.originUid);
  //         const destination = cityEntities.find((c) => c.name === route.destinationUid);

  //         return this.routeService.create({
  //           originUid: origin?.uid || '',
  //           destinationUid: destination?.uid || '',
  //           travelTime: route.travelTime,
  //           basePrice: route.basePrice,
  //           status: route.status,
  //           stops: route.stops.map((stopName) => {
  //             const stop = cityEntities.find((c) => c.name === stopName);
  //             return stop?.uid || '';
  //           }),
  //         });
  //       })
  //     );

  //     console.log('✅ Seed completado correctamente');
  //   } catch (error) {
  //     console.error('❌ Error al ejecutar el seed:', error);
  //   }
  // }
}
