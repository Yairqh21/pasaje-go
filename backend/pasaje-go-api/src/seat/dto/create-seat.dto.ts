import { IsEnum, IsIn, IsInt, IsOptional, IsString, IsUUID, Matches, Max, Min } from "class-validator";
import { SeatType } from "../entities/seat.entity";
import { Type } from "class-transformer";

export class CreateSeatDto {

    @IsUUID('4', { message: 'Bus ID must be a valid UUID' })
    bus: string;

    @IsString({ message: 'Seat number must be a string' })
    @Matches(/^[A-Za-z0-9\-]{1,10}$/, {
        message: 'Seat number must contain only letters, numbers and hyphens (max 10 chars)'
    })
    seatNumber: string;

    @IsOptional()
    @IsInt({ message: 'Floor must be an integer' })
    @Min(1, { message: 'Floor must be at least 1' })
    @Max(3, { message: 'Floor cannot be greater than 3' })
    @Type(() => Number)
    floor?: number = 1;

    @IsOptional()
    @IsEnum(SeatType, { message: 'Type must be one of: ventana, pasillo, VIP' })
    type?: SeatType = SeatType.AISLE;

    // @IsOptional()
    // @IsIn(['available', 'occupied'])
    // status?: string;
}
