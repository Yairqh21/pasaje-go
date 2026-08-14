import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, Unique, OneToMany, UpdateDateColumn, Index } from 'typeorm';
import { Bus } from '../../bus/entities/bus.entity';
import { BookingItem } from 'src/booking/entities/booking-item.entity';
import { IsEnum } from 'class-validator';

export enum SeatType {
  WINDOW = 'ventana',
  AISLE = 'pasillo',
  VIP = 'VIP'
}

export enum SeatStatus {
  AVAILABLE = 'available',
  OCCUPIED = 'occupied',
  MAINTENANCE = 'maintenance', // 🆕 Para asientos en mantenimiento
  RESERVED = 'reserved' // 🆕 Para asientos temporalmente reservados
}

@Entity({ name: 'seats' })
@Unique(['bus', 'seatNumber']) // Evita duplicados en el mismo bus
@Unique(['bus', 'seatNumber', 'floor']) // 🆕 Evita duplicados considerando piso
@Index(['bus', 'status']) // 🆕 Índice para búsquedas por estado
@Index(['bus', 'floor']) // 🆕 Índice para búsquedas por piso
@Index(['bus', 'type']) // 🆕 Índice para búsquedas por tipo
export class Seat {

  @PrimaryGeneratedColumn('increment')
  id: number; // entero autoincremental

  @ManyToOne(() => Bus, bus => bus.seats, {
    onDelete: 'CASCADE',
    nullable: false
  })
  @JoinColumn({ name: 'bus_uid' })
  bus: Bus;

  @Column({ name: 'seat_number', type: 'text' })
  seatNumber: string;

  @Column({ type: 'smallint', default: 1 })
  floor: number = 1;

  @Column({
    type: 'enum',
    enum: SeatType,
    default: SeatType.AISLE
  })
  @IsEnum(SeatType)
  type: SeatType;
  
  @Column({
    type: 'enum',
    enum: SeatStatus,
    default: SeatStatus.AVAILABLE
  })
  @IsEnum(SeatStatus)
  status: SeatStatus;

  // relaciones
  @OneToMany(() => BookingItem, bookingItems => bookingItems.seat)
  bookingItems: BookingItem[];


  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @CreateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt: Date;
}
