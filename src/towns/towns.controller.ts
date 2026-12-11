import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TownsService } from './towns.service.js';
import { CreateTownDto } from './dto/create-town.dto.js';
import { UpdateTownDto } from './dto/update-town.dto.js';
import { UpdatePoiDto } from '../poi/dto/update-poi.dto.js';

@Controller('towns')
export class TownsController {
  constructor(private readonly townsService: TownsService) { }

  @Get("")
  findTowns() {
    return this.townsService.getTowns();
  }

  @Get(":id")
  findTown(@Param("id") id: string) {
    return this.townsService.getTown(Number(id));
  }

  @Post()
  create(@Body() createTownDto: CreateTownDto) {
    return this.townsService.create(createTownDto);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateTownDto: UpdateTownDto) {
    return this.townsService.update(Number(id), updateTownDto);
  }

  @Delete(":id")
  delete(@Param("id") id: string) {
    return this.townsService.delete(Number(id));
  }

}
