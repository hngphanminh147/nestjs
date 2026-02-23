export interface ISampleRepository {
  create(entity: any, metadata: any): Promise<any>;
  update(id: string, entity: any): Promise<any>;
  delete(id: string): Promise<any>;
  findById(id: string): Promise<any>;
  findAll(): Promise<any[]>;
}

export const SampleRepository = Symbol('ISampleRepository');
