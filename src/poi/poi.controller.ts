import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PoiService } from './poi.service.js';
import { CreatePoiDto } from './dto/create-poi.dto.js';
import { UpdatePoiDto } from './dto/update-poi.dto.js';

@Controller('poi')
export class PoiController {
  constructor(private readonly poiService: PoiService) { }

  @Post()
  create(@Body() createPoiDto: CreatePoiDto) {
    return this.poiService.create(createPoiDto);
  }

  @Get()
  findAll() {
    return this.poiService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.poiService.findOne(Number(id));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePoiDto: UpdatePoiDto) {
    return this.poiService.update(Number(id), updatePoiDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.poiService.remove(Number(id));
  }
}
