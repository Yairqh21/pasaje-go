import { Expose, plainToInstance, Transform, Type } from 'class-transformer';

export class BusDto {
  @Expose() licensePlate: string;
  @Expose() model: string;
  @Expose() capacity: number;
  @Expose() type: string;
  @Expose() amenities: string[];
}

export class TripResponseDto {
  @Expose() uid: string;
  @Expose() shift: string;
  @Expose() departureTime: Date;
  @Expose() arrivalTime: Date;

  @Expose()
  @Transform(({ obj }) => {
    const bus = obj.bus;
    if (!bus) return null;
    return plainToInstance(BusDto,
      bus, { excludeExtraneousValues: true });
  })
  bus: BusDto;

  @Expose()
  @Transform(({ obj }) => obj.route?.uid)
  routeUid: string;

  @Expose()
  @Transform(({ obj }) => obj.route?.originUid?.name)
  origin: string;

  @Expose()
  @Transform(({ obj }) => obj.route?.destinationUid?.name)
  destination: string;

  @Expose()
  @Transform(({ obj }) => obj.route?.travelTime)
  travelTime: string;

  @Expose()
  @Transform(({ obj }) => parseFloat(obj.route?.basePrice))
  basePrice: number;

  @Expose()
  @Transform(({ obj }) => obj.route?.stops)
  stops: string[];
}
