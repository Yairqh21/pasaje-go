import { Expose, Transform, Type } from "class-transformer";
import { CompanyDto } from "./response-booking.dto";

export class ItemSummaryDto {
    @Expose() uid: string;
    
    @Transform(({ value }) => parseFloat(value))
    @Expose() price: number;
    
    @Expose() hasLuggage: boolean;
    
    @Transform(({ value }) => parseFloat(value))
    @Expose() luggageFee: number;
}

export class TripSummaryDto {
    @Expose() uid: string;
    @Expose() shift: string;
    
    @Transform(({ value }) => value ? new Date(value).toISOString() : null)
    @Expose() departureTime: string;
    
    @Transform(({ value }) => value ? new Date(value).toISOString() : null)
    @Expose() arrivalTime: string;

    @Transform(({ obj }) => obj.route?.originUid?.name || 'N/A')
    @Expose() origin: string;

    @Transform(({ obj }) => obj.route?.destinationUid?.name || 'N/A')
    @Expose() destination: string;

    @Transform(({ obj }) => ({
        name: obj.bus?.company?.name || 'N/A',
        logoUrl: obj.bus?.company?.logoUrl || null,
    }))
    @Expose() company: CompanyDto;
}

export class ResponseBookingListDto {
    @Expose() uid: string;
    @Expose() code: string;
    
    @Transform(({ value }) => parseFloat(value))
    @Expose() totalAmount: number;
    
    @Expose() status: string;
    @Expose() paymentMethod: string;
    @Expose() paymentStatus: string;
    
    @Transform(({ value }) => value ? new Date(value).toISOString() : null)
    @Expose() bookingDate: string;

    @Transform(({ obj }) => obj.items?.length || 0)
    @Expose() totalPassengers: number;

    @Type(() => TripSummaryDto)
    @Expose() trip: TripSummaryDto;

    @Type(() => ItemSummaryDto)
    @Expose() items: ItemSummaryDto[];
}