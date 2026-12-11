import { Module } from '@nestjs/common';
import { PoiService } from './poi.service.js';
import { PoiController } from './poi.controller.js';

@Module({
  controllers: [PoiController],
  providers: [PoiService],
})
export class PoiModule {}
