import { IsBoolean, IsDecimal, IsInt,  ValidateNested } from "class-validator";
import { CreatePassengerDto } from "src/passenger/dto/create-passenger.dto";
import { Type } from "class-transformer";

export class CreateBookingItemDto {
  @ValidateNested()
  @Type(() => CreatePassengerDto)
  passenger: CreatePassengerDto;

  @IsInt()
  seatId: string;

  @IsDecimal({ decimal_digits: '0,2' })
  price: number;

  @IsBoolean()
  hasLuggage: boolean;

  @IsDecimal({ decimal_digits: '0,2' })
  luggageFee: number;
}
