import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
  Index
} from 'typeorm';
import { Seat } from 'src/seat/entities/seat.entity';
import { Trip } from 'src/trip/entities/trip.entity';
import { Company } from 'src/company/entities/company.entity';

@Entity({ name: 'buses' })
export class Bus {

  @PrimaryGeneratedColumn('uuid')
  uid: string;

  @Index()
  @Column({
    name: 'license_plate',
    type: 'text', unique: true
  })
  licensePlate: string;

  @Column({ type: 'text' })
  model: string;

  @Column({ type: 'int' })
  capacity: number;

  @Column({
    type: 'enum',
    enum: ['operative', 'inoperative'],
    default: 'operative'
  })
  status: 'operative' | 'inoperative';

  @Column({ type: 'int' })
  floors: 1 | 2;

  @Column({
    type: 'enum',
    enum: ['normal', 'buscama'],
    default: 'normal'
  })
  type: 'normal' | 'buscama';

  @Column({
    type: 'text',
    array: true,
    nullable: true
  })
  amenities: string[];

  @ManyToOne(() => Company, company => company.bus,
    {
      onDelete: 'CASCADE',
      eager: true
    })
  @JoinColumn({ name: 'company_uid' })
  company: Company;

  @OneToMany(() => Trip, trip => trip.bus, { cascade: true })
  trips: Trip[];

  @OneToMany(() => Seat, seat => seat.bus, { cascade: true })
  seats: Seat[];

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @CreateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt: Date;

}
