import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { PoiModule } from './poi/poi.module.js';
import { TownsModule } from './towns/towns.module.js';
import { PoitypesModule } from './poitypes/poitypes.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PoiModule, TownsModule, PoitypesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
