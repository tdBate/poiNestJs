import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class TownsService {
  constructor(private readonly db: PrismaService) { }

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
