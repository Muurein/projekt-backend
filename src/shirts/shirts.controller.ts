import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ShirtsService } from './shirts.service.js';
import { CreateShirtDto } from './dto/create-shirt.dto.js';
import { UpdateShirtDto } from './dto/update-shirt.dto.js';

@Controller('shirts')
export class ShirtsController {
  constructor(private readonly shirtsService: ShirtsService) {}

  @Post()
  create(@Body() createShirtDto: CreateShirtDto) {
    return this.shirtsService.create(createShirtDto);
  }

  @Get()
  findAll() {
    return this.shirtsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.shirtsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateShirtDto: UpdateShirtDto) {
    return this.shirtsService.update(+id, updateShirtDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.shirtsService.remove(+id);
  }
}
