import { CreateDateColumn, UpdateDateColumn } from 'typeorm';

export abstract class BaseDbEntity {
  @CreateDateColumn({ name: 'created_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', nullable: false })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', nullable: true })
  updatedAt: Date;
}
