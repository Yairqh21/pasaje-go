import { IsString, IsUrl, IsNumber, Min, Max, IsEnum } from 'class-validator';
import { StautsGeneric } from 'src/common/enums/status-generic.enum';

export class CreateCompanyDto {
    @IsString()
    name: string;

    @IsUrl({}, { message: 'Logo URL must be a valid URL' })
    logoUrl: string;

    @IsNumber({}, { message: 'Rating must be a number' })
    @Min(0, { message: 'Rating must be at least 0' })
    @Max(5, { message: 'Rating must be at most 5' })
    rating: number;
}
