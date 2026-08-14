import { PartialType } from '@nestjs/mapped-types';
import { CreateCompanyDto } from './create-company.dto';
import { StautsGeneric } from 'src/common/enums/status-generic.enum';
import { IsEnum } from 'class-validator';

export class UpdateCompanyDto extends PartialType(CreateCompanyDto) {
    @IsEnum(StautsGeneric, { message: 'Status must be ACTIVE or INACTIVE' })
    status: StautsGeneric;
}
