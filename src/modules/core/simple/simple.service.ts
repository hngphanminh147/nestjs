import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMemeDto, UpdateMemeDto } from './dto';
import { SimpleResponse } from './dto/response';
import { SimpleRepository } from './simple.repository';

@Injectable()
export class SimpleService {
  constructor(private readonly repository: SimpleRepository) {}

  async create(createMemeDto: CreateMemeDto): Promise<SimpleResponse> {
    const existedEntity = await this.repository.save(createMemeDto);
    return new SimpleResponse(existedEntity);
  }

  async findAll(): Promise<SimpleResponse[]> {
    return (await this.repository.find()).map((entity) => new SimpleResponse(entity));
  }

  async findOne(id: number): Promise<SimpleResponse> {
    const existedEntity = await this.repository.findOne({ where: { id } });
    if (!existedEntity) {
      throw new NotFoundException(`Entity with id {${id}} not found`);
    }
    return new SimpleResponse(existedEntity);
  }

  async update(id: number, updateMemeDto: UpdateMemeDto): Promise<SimpleResponse> {
    const existedEntity = await this.repository.findOne({ where: { id } });
    if (!existedEntity) {
      throw new NotFoundException(`Entity with id {${id}} not found`);
    }
    Object.assign(existedEntity, updateMemeDto);
    const updatedEntity = await this.repository.save(existedEntity);
    return new SimpleResponse(updatedEntity);
  }

  async remove(id: number): Promise<boolean> {
    const existedEntity = await this.repository.findOne({ where: { id } });
    if (!existedEntity) {
      throw new NotFoundException(`Entity with id {${id}} not found`);
    }
    this.repository.softDelete({ id });
    return true;
  }
}
