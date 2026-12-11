import { IsInt, IsString, Min, MinLength } from "class-validator";

export class CreatePoiDto {
    @IsString()
    @MinLength(3)
    name: string

    @IsInt()
    @Min(0)
    townId: number

    @IsInt()
    @Min(0)
    latitude: number

    @IsInt()
    @Min(0)
    longitude: number

    @IsInt()
    @Min(0)
    poiTypeId: number

}
