import { PartialType } from '@nestjs/mapped-types';
import { CreateCompanyRoutesDto } from './create-company_routes.dto';
import { IsEnum, IsNumber, IsOptional, Min } from 'class-validator';
import { StautsGeneric } from 'src/common/enums/status-generic.enum';
//import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateCompanyRoutesDto extends PartialType(CreateCompanyRoutesDto) {
    //@ApiPropertyOptional({ description: 'Base price for the route', minimum: 0 })
    // @IsOptional()
    // @IsNumber()
    // @Min(0)
    // basePrice?: number;

    // @ApiPropertyOptional({ description: 'Status of the route', enum: StautsGeneric })
    // @IsOptional()
    // @IsEnum(StautsGeneric)
    // status?: StautsGeneric;
}