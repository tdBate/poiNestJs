import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateTownDto } from './dto/create-town.dto.js';
import { UpdateTownDto } from './dto/update-town.dto.js';

@Injectable()
export class TownsService {

  constructor(private readonly db: PrismaService) { }

  delete(id: number) {
    return this.db.town.delete({
      where: { id: id }
    });
  }

  update(id: number, updateTownDto: UpdateTownDto) {
    return this.db.town.update({
      where: { id: id },
      data: updateTownDto
    })
  }

  create(createTownDto: CreateTownDto) {
    return this.db.town.create({
      data: createTownDto
    });
  }

  getTowns() {
    return this.db.town.findMany();
  }

  getTown(id: number) {
    return this.db.town.findUniqueOrThrow({
      where: { id: id },
      include: {
        pois: {
        }
      }
    }
    );
  }

}
