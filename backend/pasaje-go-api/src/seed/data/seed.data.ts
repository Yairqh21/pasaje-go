import { CreateBusDto } from "src/bus/dto/create-bus.dto";
import { CreateCityDto } from "src/city/dto/create-city.dto";
import { CreateCompanyDto } from "src/company/dto/create-company.dto";
import { CreateRouteDto } from "src/route/dto/create-route.dto";

export const cities: CreateCityDto[] = [
  { name: "Lima", country: "Perú" },
  { name: "Arequipa", country: "Perú" },
  { name: "Trujillo", country: "Perú" },
  { name: "Chiclayo", country: "Perú" },
  { name: "Piura", country: "Perú" },
  { name: "Cusco", country: "Perú" },
  { name: "Iquitos", country: "Perú" },
  { name: "Pucallpa", country: "Perú" },
  { name: "Juliaca", country: "Perú" },
  { name: "Tacna", country: "Perú" },
  { name: "Ica", country: "Perú" },
  { name: "Cajamarca", country: "Perú" },
  { name: "Ayacucho", country: "Perú" },
  { name: "Huancayo", country: "Perú" },
  { name: "Huánuco", country: "Perú" },
  { name: "Sullana", country: "Perú" },
  { name: "Tarapoto", country: "Perú" },
  { name: "Tumbes", country: "Perú" },
  { name: "Puno", country: "Perú" }
];
export const companies: CreateCompanyDto[] = [
  {
    name: "Peru Express",
    logoUrl: "https://example.com/logos/peru_express.png",
    rating: 4.50,
  },
  {
    name: "Andes Travel",
    logoUrl: "https://example.com/logos/andes_travel.png",
    rating: 4.20,
  },
  {
    name: "Inka Bus",
    logoUrl: "https://example.com/logos/inka_bus.png",
    rating: 4.70,
  },
  {
    name: "Costa Norte",
    logoUrl: "https://example.com/logos/costa_norte.png",
    rating: 3.90,
  },
  {
    name: "Selva Tours",
    logoUrl: "https://example.com/logos/selva_tours.png",
    rating: 4.30
  }
];
export const buses: CreateBusDto[] = [
  {
    licensePlate: "ABC-123",
    model: "Mercedes Benz O500",
    capacity: 42,
    type: "buscama",
    floors: 2,
    company: "",
    amenities: ["WiFi", "Baño", "Pantallas individuales"]
  },
  {
    licensePlate: "XYZ-456",
    model: "Volvo 9700",
    capacity: 36,
    type: "normal",
    floors: 1,
    company: "",
    amenities: ["Baño", "Aire acondicionado"]
  },
  {
    licensePlate: "JKL-789",
    model: "Scania Marcopolo",
    capacity: 48,
    type: "buscama",
    floors: 2,
    company: "",
    amenities: ["WiFi", "Baño", "Reclinables 160°"]
  },
  {
    licensePlate: "MNO-321",
    model: "Irizar i6",
    capacity: 40,
    type: "normal",
    floors: 1,
    company: "",
    amenities: ["Baño", "USB cargador"]
  },
  {
    licensePlate: "PQR-654",
    model: "Volvo B430R",
    capacity: 44,
    type: "buscama",
    floors: 2,
    company: "",
    amenities: ["WiFi", "Baño", "Pantallas", "Café"]
  },
  {
    licensePlate: "STU-987",
    model: "Mercedes Benz Paradiso",
    capacity: 38,
    type: "normal",
    floors: 1,
    company: "",
    amenities: ["Baño", "Aire acondicionado"]
  },
  {
    licensePlate: "VWX-159",
    model: "Scania G7",
    capacity: 50,
    type: "buscama",
    floors: 2,
    company: "",
    amenities: ["WiFi", "Baño", "Refrigerio"]
  },
  {
    licensePlate: "YZA-753",
    model: "Volvo 9800",
    capacity: 46,
    type: "normal",
    floors: 1,
    company: "",
    amenities: ["Baño", "USB", "Pantallas"]
  },
  {
    licensePlate: "BCD-852",
    model: "Irizar PB",
    capacity: 40,
    type: "buscama",
    floors: 2,
    company: "Flores",
    amenities: ["WiFi", "Baño", "Reclinables"]
  },
  {
    licensePlate: "EFG-963",
    model: "Marcopolo G8",
    capacity: 42,
    type: "normal",
    floors: 1,
    company: "",
    amenities: ["Baño", "Aire acondicionado"]
  }
];
enum RouteStatus {
  ACTIVE = 'active',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed',
}
export const routes: CreateRouteDto[] = [
  {
    originUid: "",
    travelTime: "16h 30m",
    basePrice: 120.50,
    status: RouteStatus.ACTIVE,
    stops: ["Ica"],
    destinationUid: ""
  },
  {
    originUid: "",
    travelTime: "10h 15m",
    basePrice: 95.00,
    status: RouteStatus.ACTIVE,
    stops: ["Juliaca", "Puno"],
    destinationUid: ""
  },
  {
    originUid: "",
    travelTime: "12h 45m",
    basePrice: 110.75,
    status: RouteStatus.ACTIVE,
    stops: ["Juliaca", "Arequipa"],
    destinationUid: ""
  },
  {
    originUid: "",
    travelTime: "4h 30m",
    basePrice: 60.00,
    status: RouteStatus.ACTIVE,
    stops: ["Cajamarca"],
    destinationUid: ""
  },
  {
    originUid: "",
    travelTime: "6h 00m",
    basePrice: 55.50,
    status: RouteStatus.ACTIVE,
    stops: ["Sullana", "Tumbes"],
    destinationUid: ""
  },
  {
    originUid: "",
    travelTime: "10h 00m",
    basePrice: 100.00,
    status: RouteStatus.ACTIVE,
    stops: ["Tarapoto"],
    destinationUid: ""
  },
  {
    originUid: "",
    travelTime: "8h 20m",
    basePrice: 80.00,
    status: RouteStatus.ACTIVE,
    stops: ["Huancayo", "Ayacucho"],
    destinationUid: ""
  },
  {
    originUid: "",
    travelTime: "6h 45m",
    basePrice: 70.00,
    status: RouteStatus.ACTIVE,
    stops: ["Huancayo"],
    destinationUid: ""
  },
  {
    originUid: "",
    travelTime: "7h 00m",
    basePrice: 75.25,
    status: RouteStatus.ACTIVE,
    stops: ["Juliaca"],
    destinationUid: ""
  },
  {
    originUid: "",
    travelTime: "9h 10m",
    basePrice: 85.00,
    status: RouteStatus.ACTIVE,
    stops: ["Trujillo", "Chiclayo"],
    destinationUid: ""
  }
];
