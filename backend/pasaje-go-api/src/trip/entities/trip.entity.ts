import { IsUUID } from "class-validator";
import { Booking } from "src/booking/entities/booking.entity";
import { Bus } from "src/bus/entities/bus.entity";
import { Route } from "src/route/entities/route.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('trips')
export class Trip {

    @IsUUID()
    @PrimaryGeneratedColumn('uuid')
    uid: string;

    @ManyToOne(() => Route, route => route.trip, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'route_uid' })
    route: Route; 

    @ManyToOne(() => Bus, bus => bus.trips, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'bus_uid' })
    bus: Bus;

    @OneToMany(() => Booking, booking => booking.trip)
    booking: Booking[];

    @Column({ type: 'text' })
    shift: string;

    @Column({ name: 'departure_time', type: 'timestamp' })
    departureTime: Date;

    @Column({ name: 'arrival_time', type: 'timestamp' })
    arrivalTime: Date;

    @Column({
        type: 'enum',
        enum: ['active', 'cancelled', 'completed'],
        default: 'active'
    })
    status: string;

    @Column({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;

    @Column({ name: 'updated_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    updatedAt: Date;
}