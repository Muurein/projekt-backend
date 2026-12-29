import { Module } from '@nestjs/common';
import { ShirtsService } from './shirts.service.js';
import { ShirtsController } from './shirts.controller.js';

@Module({
  controllers: [ShirtsController],
  providers: [ShirtsService],
})
export class ShirtsModule {}
