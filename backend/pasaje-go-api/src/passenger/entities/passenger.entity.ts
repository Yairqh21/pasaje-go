import { User } from "src/users/entities/user.entity";
import { BookingItem } from "src/booking/entities/booking-item.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('passengers')
export class Passenger {
    @PrimaryGeneratedColumn('uuid')
    uid: string;

    @ManyToOne(() => User, (user) => user.passengers, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_uid' })
    user?: User;  

    @Column('text', { name: 'document_type' })
    documentType: string;

    @Column('text', { name: 'document_number' })
    documentNumber: string;

    @Column('text')
    country: string;

    @Column('text', { name: 'first_name' })
    firstName: string;

    @Column('text', { name: 'last_name' })
    lastName: string;

    @Column('date', { name: 'birth_date' })
    birthDate: Date;

    @Column('text')
    email: string;

    @Column('text')
    phone: string;

    @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
    updatedAt: Date;

    //Relaciones
    @OneToMany(() => BookingItem, (bookingItem) => bookingItem.passenger)
    bookingItems: BookingItem[];


    //   Indexes {
    //     (document_type, document_number, country)[unique]
    // }

}
