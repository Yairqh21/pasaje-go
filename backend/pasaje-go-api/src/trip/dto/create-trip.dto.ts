import { IsString, IsUUID } from 'class-validator';

export class CreateTripDto {
    @IsUUID()
    route: string;

    @IsUUID()
    bus: string;

    @IsString()
    shift: string;

    @IsString()
    departureTime: string;

    @IsString()
    arrivalTime: string;

    @IsString()
    avalibleSeats: string;

    @IsString()
    status: string;
}
