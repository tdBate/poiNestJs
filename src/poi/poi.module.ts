import { Module } from '@nestjs/common';
import { PoiService } from './poi.service.js';
import { PoiController } from './poi.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [PoiController],
  providers: [PoiService],
})
export class PoiModule { }
