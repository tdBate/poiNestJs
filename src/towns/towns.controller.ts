import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TownsService } from './towns.service.js';
import { CreateTownDto } from './dto/create-town.dto.js';
import { UpdateTownDto } from './dto/update-town.dto.js';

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

}
