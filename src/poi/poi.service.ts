import { Injectable } from '@nestjs/common';
import { CreatePoiDto } from './dto/create-poi.dto.js';
import { UpdatePoiDto } from './dto/update-poi.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoiService {

  constructor(private readonly db: PrismaService) { }

  create(createPoiDto: CreatePoiDto) {
    return 'This action adds a new poi';
  }

  findAll() {
    return this.db.poi.findMany();
  }

  findOne(id: number) {
    return `This action returns a #${id} poi`;
  }

  update(id: number, updatePoiDto: UpdatePoiDto) {
    return `This action updates a #${id} poi`;
  }

  remove(id: number) {
    return `This action removes a #${id} poi`;
  }
}
