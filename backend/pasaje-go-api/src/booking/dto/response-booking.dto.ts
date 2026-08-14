import { Expose, Transform, Type } from "class-transformer";

export class PassengerDto {
    @Expose() uid: string;
    @Expose() documentType: string;
    @Expose() documentNumber: string;
    @Expose() country: string;
    @Expose() firstName: string;
    @Expose() lastName: string;
    
    @Transform(({ value }) => value ? new Date(value).toISOString().split('T')[0] : null)
    @Expose() birthDate: string;
    
    @Expose() email: string;
    @Expose() phone: string;
}

export class SeatDetailDto {
    @Expose() id: number;
    @Expose() seatNumber: string;
    @Expose() floor: number;
    @Expose() type: string;
}

export class ItemDetailDto {
    @Expose() uid: string;
    
    @Transform(({ value }) => parseFloat(value))
    @Expose() price: number;
    
    @Expose() hasLuggage: boolean;
    
    @Transform(({ value }) => parseFloat(value))
    @Expose() luggageFee: number;

    @Type(() => PassengerDto)
    @Expose() passenger: PassengerDto;

    @Type(() => SeatDetailDto)
    @Expose() seat: SeatDetailDto;
}

export class CompanyDto {
    @Expose() name: string;
    @Expose() logoUrl: string;
}

export class RouteDetailDto {
    @Transform(({ obj }) => obj.route?.originUid?.name)
    @Expose() origin: string;

    @Transform(({ obj }) => obj.route?.destinationUid?.name)
    @Expose() destination: string;
}

export class TripDetailDto {
    @Expose() uid: string;
    @Expose() shift: string;
    
    @Transform(({ value }) => value ? new Date(value).toISOString() : null)
    @Expose() departureTime: string;
    
    @Transform(({ value }) => value ? new Date(value).toISOString() : null)
    @Expose() arrivalTime: string;

    @Transform(({ obj }) => obj.route?.originUid?.name)
    @Expose() origin: string;

    @Transform(({ obj }) => obj.route?.destinationUid?.name)
    @Expose() destination: string;

    @Transform(({ obj }) => ({
        name: obj.bus?.company?.name || 'N/A',
        logoUrl: obj.bus?.company?.logoUrl || null,
    }))
    @Expose() company: CompanyDto;
}

export class ResponseBookingDto {
    @Expose() uid: string;
    @Expose() code: string;
    
    @Transform(({ value }) => parseFloat(value))
    @Expose() totalAmount: number;
    
    @Expose() status: string;
    @Expose() paymentMethod: string;
    @Expose() paymentStatus: string;
    
    @Transform(({ value }) => value ? new Date(value).toISOString() : null)
    @Expose() bookingDate: string;

    @Type(() => TripDetailDto)
    @Expose() trip: TripDetailDto;

    @Type(() => ItemDetailDto)
    @Expose() items: ItemDetailDto[];
}
