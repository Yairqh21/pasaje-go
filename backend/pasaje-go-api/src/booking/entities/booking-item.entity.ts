import { Passenger } from "src/passenger/entities/passenger.entity";
import { Seat } from "src/seat/entities/seat.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Booking } from "./booking.entity";

@Entity('booking_items')
export class BookingItem {

    @PrimaryGeneratedColumn('uuid')
    uid: string;

    @ManyToOne(() => Booking, (booking) => booking.items )
    @JoinColumn({ name: 'booking_uid', referencedColumnName: 'uid' })
    booking: Booking;

    @ManyToOne(() => Passenger, (passenger) => passenger.bookingItems)
    @JoinColumn({ name: 'passenger_uid' })
    passenger: Passenger;

    @ManyToOne(() => Seat, (seat) => seat.bookingItems)
    @JoinColumn({ name: 'seat_id' })
    seat: Seat;

    @Column('decimal', { precision: 10, scale: 2 })
    price: number;

    @Column('boolean', { name: 'has_luggage', default: false })
    hasLuggage: boolean;

    @Column('decimal', { name: 'luggage_fee', precision: 10, scale: 2 })
    luggageFee: number; //decimal(10, 2)[default: 0.00]

    @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
    updatedAt: Date;

    //   Indexes {
    //     (booking_uid, passenger_uid)[unique]  // Un pasajero por reserva
    //         (booking_uid, seat_uid)[unique]       // Un asiento por reserva
    //     booking_uid
    //     seat_uid
    // }

}