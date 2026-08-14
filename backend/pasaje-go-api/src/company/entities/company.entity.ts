import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { CompanyRoutes } from "./company_routes.entity";
import { Bus } from "src/bus/entities/bus.entity";
import { StautsGeneric } from "src/common/enums/status-generic.enum";

@Entity('companies')
export class Company {

    @PrimaryGeneratedColumn('uuid')
    uid: string;

    @Column('text', { nullable: true })
    name: string;

    @Column('text', {
        name: 'logo_url',
        nullable: true
    })
    logoUrl: string;

    @Column('decimal', {
        name: 'rating',
        precision: 10,
        scale: 2
    })
    rating: number;

    @Column({
        type: 'enum',
        enum: StautsGeneric,
        default: StautsGeneric.ACTIVE
    })
    status: string;

    @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
    updatedAt: Date;

    //realciones
    @OneToMany(() => CompanyRoutes, companyRoutes => companyRoutes.companyUid)
    companyRoutes: CompanyRoutes[]

    @OneToMany(() => Bus, bus => bus.company)
    bus: Bus

}
