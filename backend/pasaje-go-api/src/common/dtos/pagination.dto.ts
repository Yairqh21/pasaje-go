import { Type } from "class-transformer";
import { IsIn, IsInt, IsOptional, IsPositive, Max, Min } from "class-validator";

export class PaginationDto {

    @IsOptional()
    @IsPositive()
    @Type( () => Number ) // enableImplicitConversions: true
    @IsInt()
    @Min(1)
    @Max(100)
    limit?: number = 10;
    

    @IsOptional()
    @Type( () => Number ) // enableImplicitConversions: true
    @IsInt()
    @Min(0)
    offset?: number = 0;
}