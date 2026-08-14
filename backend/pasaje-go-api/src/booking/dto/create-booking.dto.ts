import { IsBoolean, IsDateString, IsDecimal, IsEnum, IsOptional, IsString, IsUUID } from "class-validator";

export class CreateBookingDto {
    @IsString()
    code: string;

    @IsUUID()
    @IsOptional()
    userUid?: string;

    @IsUUID()
    tripUid: string;

    @IsDecimal({ decimal_digits: '0,2' })
    totalAmount: number;

    @IsEnum(['reserved', 'paid', 'cancelled'])
    status: string;

    @IsEnum(['cash', 'card', 'wallet'])
    paymentMethod: string;

    @IsEnum(['pending', 'completed', 'failed', 'refunded'])
    paymentStatus: string;

    @IsDateString()
    bookingDate: Date;
}
