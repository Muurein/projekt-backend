import { Module } from '@nestjs/common';
import { BottomsService } from './bottoms.service.js';
import { BottomsController } from './bottoms.controller.js';

@Module({
  controllers: [BottomsController],
  providers: [BottomsService],
})
export class BottomsModule {}
