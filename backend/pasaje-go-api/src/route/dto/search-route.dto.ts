
import { IsOptional, IsString, IsDateString, IsEnum, IsNotEmpty } from 'class-validator';

export enum Shift {
  MORNING = 'mañana',
  AFTERNOON = 'tarde',
  NIGHT = 'noche'
}

export class SearchRouteDto {
  @IsString()
  @IsNotEmpty()
  origin: string;

  @IsString()
  @IsNotEmpty()
  destination: string;

  @IsDateString()
  @IsNotEmpty()
  departureTime: string;

  @IsOptional()
  @IsEnum(Shift)
  shift?: Shift;
}