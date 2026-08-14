import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { Trip } from 'src/trip/entities/trip.entity';
import { CompanyRoutes } from 'src/company/entities/company_routes.entity';
import { City } from 'src/city/entities/city.entity';

@Entity({ name: 'routes' })
export class Route {
  @PrimaryGeneratedColumn('uuid')
  uid: string;

  @ManyToOne(() => City, city => city.routesAsOrigin, { eager: true })
  @JoinColumn({ name: 'origin_uid' })
  originUid: City;

  @ManyToOne(() => City, city => city.routesAsDestination, { eager: true })
  @JoinColumn({ name: 'destination_uid' })
  destinationUid: City;

  @Column('text', { name: 'travel_time' })
  travelTime: string;

  // @Column('decimal', { name: 'base_price', precision: 10, scale: 2 })
  // basePrice: number;

  @Column({
    type: 'enum',
    enum: ['active', 'cancelled', 'completed'],
    default: 'active',
  })
  status?: string;

  @Column({ type: 'text', array: true, nullable: true })
  stops?: string[];

  @OneToMany(() => Trip, trip => trip.route, {
    cascade: true,
    eager: false,
  })
  trip: Trip[];

  // Relación con CompanyRoutes
  @OneToMany(() => CompanyRoutes, companyRoute => companyRoute.routeUid)
  companyRoutes: CompanyRoutes[];

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt: Date;
}
