import { BaseDbEntity } from 'src/modules/ddd/shared/infrastructure/db-entities/base.db-entity';
import { Column, Entity } from 'typeorm';

@Entity('cqrs_sample_entity')
export class SampleDbEntity extends BaseDbEntity {
  @Column({ name: 'id', type: 'uuid', primary: true })
  id: string;

  @Column({ name: 'name', type: 'text' })
  name: string;

  @Column({ name: 'count', type: 'integer', nullable: true })
  count: number;

  @Column({ name: 'state', type: 'text' })
  state: string;
}
