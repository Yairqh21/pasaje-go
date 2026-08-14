import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, Unique, UpdateDateColumn, OneToMany } from 'typeorm';
import { Seat } from '../../seat/entities/seat.entity';
import { User } from '../../users/entities/user.entity';
import { Trip } from 'src/trip/entities/trip.entity';
import { BookingItem } from './booking-item.entity';

@Entity({ name: 'bookings' })
//@Unique(['trip', 'seat']) // 🚩 evita duplicar asiento en una ruta
export class Booking {

  @PrimaryGeneratedColumn('uuid')
  uid: string;

  @Column({ type: 'varchar', unique: true })
  code: string;

  @Column('decimal', { precision: 10, scale: 2 })
  totalAmount: number;


  @ManyToOne(() => User, user => user.booking, { eager: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user?: User;

  @OneToMany(() => BookingItem, item => item.booking, { cascade: true })
  items: BookingItem[];
  

  @ManyToOne(() => Trip, trip => trip.booking, { eager: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'schedule_id' })
  trip: Trip;

  @Column({
    type: 'enum',
    enum: ['reserved', 'paid', 'cancelled'],
    default: 'reserved'
  })
  status: string;

  @Column({
    name: 'payment_method',
    type: 'enum',
    enum: ['cash', 'card', 'wallet'],
    default: 'cash'
  })
  paymentMethod: string;

  @Column({
    name: 'payment_status',
    type: 'enum',
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending'
  })
  paymentStatus: string;

  @Column({ type: 'timestamp', name: 'booking_date' })
  bookingDate: Date;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt: Date;
}
