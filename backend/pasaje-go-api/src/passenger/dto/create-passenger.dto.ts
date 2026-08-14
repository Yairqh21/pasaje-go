import { IsDateString, IsOptional, IsString, IsUUID } from "class-validator";

export class CreatePassengerDto {
    
    @IsUUID()
    @IsOptional()
    userUid: string;

    @IsString()
    documentType: string;

    @IsString()
    documentNumber: string;

    @IsString()
    country: string;

    @IsString()
    firstName: string;

    @IsString()
    lastName: string;

    @IsDateString()
    birthDate: Date;

    @IsString()
    email: string;

    @IsString()
    phone: string;

}
