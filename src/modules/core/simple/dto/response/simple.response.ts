import { SimpleEntity } from '@core/simple/entities';
import { DeepPartial } from 'typeorm';

export class SimpleResponse {
  id: number;

  name: string;

  constructor(entity: DeepPartial<SimpleEntity>) {
    this.id = entity.id;
    this.name = entity.name;
  }
}
