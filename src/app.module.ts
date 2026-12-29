import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { BottomsModule } from './bottoms/bottoms.module.js';
import { createObserveModule } from '@nestjs/observe';
import { ShirtsModule } from './shirts/shirts.module.js';
import { UsersModule } from './users/users.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Bottom } from './bottoms/entities/bottom.entity.js';
import { Shirt } from './shirts/entities/shirt.entity.js';
import { User } from './users/entities/user.entity.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? "YOUR_APP_KEY",
      appSecret: process.env.OBSERVE_APP_SECRET ?? "YOUR_APP_SECRET",
      serviceId: "fullstackprojekt",
    }),
    BottomsModule,
    ShirtsModule,
    UsersModule,
    TypeOrmModule.forRoot({
      type: "mysql",
      host: "localhost",
      port: 3306,
      username: "root",
      password: "",
      database: "fullstack-projekt",
      entities: [Bottom, Shirt, User],
      synchronize: true
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
