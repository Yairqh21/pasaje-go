
export class BusResponseDto {
  uid: string;
  licensePlate: string;
  model: string;
  capacity: number;
  status: string;
  seats: { id: number; seatNumber: string; status: string }[];
  companyName?: string;
  companyUid?: string;
  createdAt: Date;
  updatedAt: Date;
}
