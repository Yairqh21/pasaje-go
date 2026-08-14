import { BeforeInsert, BeforeUpdate, Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Booking } from '../../booking/entities/booking.entity';
import { Passenger } from '../../passenger/entities/passenger.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  uid: string;

  @Column('text', { unique: true })
  username: string;

  @Column('text', { select: false })
  password?: string;

  @Column('text', { unique: true })
  email: string;

  @Column({
    type: 'enum',
    enum: ['pasajero', 'admin', 'chofer'],
    default: 'pasajero'
  })
  role: string;

  @OneToMany(() => Booking, booking => booking.user)
  booking: Booking[];

  @OneToMany(() => Passenger, (passenger) => passenger.user)
  passengers: Passenger[];

  @Column('boolean', { name: 'is_active', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    if (this.password && !this.password.startsWith('$2b$')) {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    }
  }
}
