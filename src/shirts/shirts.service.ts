import { Injectable } from '@nestjs/common';
import { CreateShirtDto } from './dto/create-shirt.dto.js';
import { UpdateShirtDto } from './dto/update-shirt.dto.js';

@Injectable()
export class ShirtsService {
  create(createShirtDto: CreateShirtDto) {
    return 'This action adds a new shirt';
  }

  findAll() {
    return `This action returns all shirts`;
  }

  findOne(id: number) {
    return `This action returns a #${id} shirt`;
  }

  update(id: number, updateShirtDto: UpdateShirtDto) {
    return `This action updates a #${id} shirt`;
  }

  remove(id: number) {
    return `This action removes a #${id} shirt`;
  }
}
