import { Injectable } from '@nestjs/common';
import { CreatePoiDto } from './dto/create-poi.dto.js';
import { UpdatePoiDto } from './dto/update-poi.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoiService {

  constructor(private readonly db: PrismaService) { }

  create(createPoiDto: CreatePoiDto) {
    return this.db.poi.create({
      data: {
        name: createPoiDto.name,
        townId: createPoiDto.townId,
        latitude: createPoiDto.latitude,
        longitude: createPoiDto.longitude,
        poiTypeId: createPoiDto.poiTypeId
      }
    })
  }

  findAll() {
    return this.db.poi.findMany();
  }

  findOne(id: number) {
    return this.db.poi.findUniqueOrThrow({
      where: { id: id }
    }
    );
  }

  update(id: number, updatePoiDto: UpdatePoiDto) {
    return this.db.poi.update({
      where: { id: id },
      data: updatePoiDto
    })
  }

  remove(id: number) {
    return this.db.poi.delete({
      where: { id: id }
    });
  }
}
