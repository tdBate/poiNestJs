import { IsInt, IsString, Min, MinLength } from "class-validator";

export class CreateTownDto {
    @IsString()
    @MinLength(3)
    name: string

    @IsInt()
    @Min(0)
    population: number

    @IsInt()
    @Min(0)
    area: number
}
