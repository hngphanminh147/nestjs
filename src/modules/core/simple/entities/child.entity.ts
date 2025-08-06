import { AbstractBaseEntity } from '@common/entities';
import { Column, Entity } from 'typeorm';

@Entity({ name: 'child' })
export class ChildEntity extends AbstractBaseEntity {
  @Column({ name: 'x', type: 'integer', nullable: false })
  x: number;

  @Column({ name: 'y', type: 'integer', nullable: false })
  y: number;

  @Column({ name: 'width', type: 'integer', nullable: false })
  width: number;

  @Column({ name: 'height', type: 'integer', nullable: false })
  height: number;
}
