import { Injectable } from '@nestjs/common';
import { ISampleRepository } from '../domain/cqrs/sample.repository';

@Injectable()
export class SampleRepository implements ISampleRepository {
  async create(entity: any, metadata: any): Promise<any> {
    // Implementation for creating an entity
    return { id: 'new-id', ...entity, ...metadata };
  }

  async update(id: string, entity: any): Promise<any> {
    // Implementation for updating an entity by id
    return { id, ...entity };
  }

  async delete(id: string): Promise<any> {
    // Implementation for deleting an entity by id
    return { id };
  }

  async findById(id: string): Promise<any> {
    // Implementation for finding an entity by id
    return { id, name: 'Sample Entity' };
  }

  async findAll(): Promise<any[]> {
    // Implementation for finding all entities
    return [
      { id: '1', name: 'Entity One' },
      { id: '2', name: 'Entity Two' },
    ];
  }
}
