import { PartialType } from '@nestjs/mapped-types';
import { CreateShirtDto } from './create-shirt.dto.js';

export class UpdateShirtDto extends PartialType(CreateShirtDto) {}
