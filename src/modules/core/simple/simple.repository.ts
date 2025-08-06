import { BaseRepository } from '@common/repositories';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SimpleEntity } from './entities';

@Injectable()
export class SimpleRepository extends BaseRepository<SimpleEntity> {
  constructor(@InjectRepository(SimpleEntity) repository: Repository<SimpleEntity>) {
    super(repository);
  }
}
