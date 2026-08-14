import { PartialType } from '@nestjs/mapped-types';
import { CreateSeatDto } from './create-seat.dto';
import { IsEnum, IsOptional } from 'class-validator';
import { SeatStatus } from '../entities/seat.entity';

export class UpdateSeatDto extends PartialType(CreateSeatDto) {

    @IsOptional()
    @IsEnum(SeatStatus, { message: 'Status must be one of: available, occupied, maintenance, reserved' })
    status?: SeatStatus;
}
