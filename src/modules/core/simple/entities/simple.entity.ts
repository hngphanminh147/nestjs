import { AbstractBaseEntity } from '@common/entities';
import { Column, Entity } from 'typeorm';
import { ChildEntity } from './child.entity';

@Entity({ name: 'simple' })
export class SimpleEntity extends AbstractBaseEntity {
  @Column({ name: 'name', type: 'varchar', nullable: false })
  name: string;

  @Column({ name: 'children', type: 'varchar', array: true, default: [] })
  children: ChildEntity[];
}
