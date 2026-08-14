export class CompanyRoutesResponseDto {
    uid: string;
    companyUid: string;
    routeOrigin: string;
    stops: string[];
    routeDestination: string;
    travelTime: string;
    basePrice: number;
    status: string;
}