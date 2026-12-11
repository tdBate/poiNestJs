import { Module } from '@nestjs/common';
import { PoiService } from './poi.service.js';
import { PoiController } from './poi.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  imports: [PrismaService],
  controllers: [PoiController],
  providers: [PoiService],
})
export class PoiModule { }
