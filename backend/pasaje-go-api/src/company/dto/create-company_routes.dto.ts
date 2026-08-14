import {
    IsUUID,
    IsNumber,
    Min,
    IsOptional,
    IsEnum,
} from 'class-validator';
import { StautsGeneric } from 'src/common/enums/status-generic.enum';

export class CreateCompanyRoutesDto {
    @IsUUID('4', { message: 'companyUid must be a valid UUID' })
    companyUid: string;

    @IsUUID('4', { message: 'routeUid must be a valid UUID' })
    routeUid: string;

    @IsNumber({}, { message: 'basePrice must be a number' })
    @Min(0, { message: 'basePrice must be greater than or equal to 0' })
    basePrice: number;

    // @ApiPropertyOptional({ description: 'Status of the route', enum: StautsGeneric })
    @IsOptional()
    @IsEnum(StautsGeneric)
    status?: StautsGeneric;

}
