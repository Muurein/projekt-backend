import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { BottomsModule } from './bottoms/bottoms.module.js';

@Module({
  imports: [BottomsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
