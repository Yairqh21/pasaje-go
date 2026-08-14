import { Type } from "class-transformer";
import {
  IsUUID,
  IsString,
  IsEnum,
  IsOptional,
  IsNumber,
  IsPositive
} from "class-validator";

enum RouteStatus {
  ACTIVE = 'active',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed',
}

export class CreateRouteDto {
  @IsUUID()
  originUid: string;

  @IsUUID()
  destinationUid: string;

  @IsString()
  travelTime: string;

  @IsNumber()
  @IsPositive()
  basePrice: number;

  @IsEnum(RouteStatus)
  @IsOptional()
  status?: RouteStatus;

  @IsOptional()
  @IsString({ each: true })
  @Type(() => String)
  stops?: string[];
}
