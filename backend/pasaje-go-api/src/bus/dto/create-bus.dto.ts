import {
  IsString,
  IsInt,
  IsArray,
  IsIn,
  IsOptional,
  IsUUID,
  Length,
  Matches,
  Min,
  Max
} from 'class-validator';

export class CreateBusDto {
  @IsString()
  @Length(1, 10)
  @Matches(/^[A-Z]{3}-\d{3}$/)
  licensePlate: string;

  @IsString()
  @Length(1, 50)
  model: string;

  @IsInt()
  @Min(1)
  @Max(100)
  capacity: number;

  @IsIn(['operative', 'inoperative'])
  status?: 'operative' | 'inoperative';

  @IsIn(['normal', 'buscama'])
  type: 'normal' | 'buscama';

  @IsIn([1, 2])
  floors: 1 | 2;

  @IsUUID()
  company: string;

  @IsArray()
  @IsOptional()
  @IsString({ each: true })
  amenities?: string[];
}

