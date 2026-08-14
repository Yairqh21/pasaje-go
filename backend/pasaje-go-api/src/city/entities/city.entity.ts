import { IsString, IsUUID } from "class-validator";
import { create } from "domain";
import { Route } from "src/route/entities/route.entity";
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity("cities")
export class City {
    @PrimaryGeneratedColumn("uuid")
    uid: string;

    @Column("text")
    name: string;

    @Column("text")
    country: string;

    @CreateDateColumn({ name: "created_at", type: "timestamp" })
    createdAt: Date;

    // Relaciones: ORIGEN
    @OneToMany(() => Route, (route) => route.originUid)
    routesAsOrigin: Route[];

    // Relaciones: DESTINO
    @OneToMany(() => Route, (route) => route.destinationUid)
    routesAsDestination: Route[];
}

