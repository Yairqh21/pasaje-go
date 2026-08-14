import { Type } from "class-transformer";
import { IsArray, ValidateNested } from "class-validator";
import { CreateBookingDto } from "./create-booking.dto";
import { CreateBookingItemDto } from "./create-booking_item.dto";

export class CreateBookingWithItemsDto {
  @ValidateNested()
  @Type(() => CreateBookingDto)
  booking: CreateBookingDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateBookingItemDto)
  items: CreateBookingItemDto[];
}