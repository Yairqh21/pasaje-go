import { Expose, Transform, Type } from 'class-transformer';

export class CompanyInfoDto {
    @Expose()
    @Transform(({ obj }) => obj.name)
    name: string;

    @Expose()
    @Transform(({ obj }) => obj.logoUrl)
    logoUrl: string;

    @Expose()
    @Transform(({ obj }) => obj.rating)
    rating: string;
}

export class TripInfoDto {
    @Expose()
    @Transform(({ obj }) => obj.bus?.licensePlate)
    bus: string;

    @Expose()
    shift: string;

    @Expose()
    departureTime: Date;

    @Expose()
    arrivalTime: Date;
}

export class RouteResponseDto {
    @Expose()
    uid: string;

    @Expose()
    @Transform(({ obj }) => obj.originUid?.name)
    origin: string;

    @Expose()
    @Transform(({ obj }) => obj.destinationUid?.name)
    destination: string;

    @Expose()
    travelTime: string;

    @Expose()
    basePrice: number;

    @Expose()
    stops: string[];


@Expose()
@Transform(({ obj }) => {
  const company = obj.company;
  if (!company) return null;
  return {
    name: company.name,
    logoUrl: company.logoUrl,
    rating: company.rating,
  };
})
company: CompanyInfoDto;


    @Expose()
    @Transform(({ obj }) => {
        const trip = obj.trip?.[0];
        if (!trip) return null;
        return {
            uid: trip.uid,
            bus: trip.bus?.licensePlate,
            shift: trip.shift,
            departureTime: trip.departureTime,
            arrivalTime: trip.arrivalTime,
        };
    })
    trip: TripInfoDto;
}


