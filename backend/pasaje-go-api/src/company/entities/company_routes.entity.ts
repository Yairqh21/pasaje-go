import {
    Column, CreateDateColumn,
    Entity, JoinColumn,
    PrimaryGeneratedColumn, Unique,
    ManyToOne, UpdateDateColumn
} from "typeorm";
import { Company } from "./company.entity";
import { Route } from "src/route/entities/route.entity";
import { StautsGeneric } from "src/common/enums/status-generic.enum";

@Entity('company_routes')
@Unique(['companyUid', 'routeUid'])
export class CompanyRoutes {

    @PrimaryGeneratedColumn('uuid')
    uid: string;

    @Column({ name: 'company_uid', type: 'uuid' })
    companyUidRef: string;

    @ManyToOne(() => Company, company => company.companyRoutes)
    @JoinColumn({ name: 'company_uid' })
    companyUid: Company;

    @ManyToOne(() => Route, route => route.companyRoutes)
    @JoinColumn({ name: 'route_uid' })
    routeUid: Route;

    @Column('decimal', { precision: 10, scale: 2 })
    basePrice: number;

    @Column({
        type: 'enum',
        enum: StautsGeneric,
        default: StautsGeneric.ACTIVE
    })
    status: string;

    @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
    updatedAt: Date
}