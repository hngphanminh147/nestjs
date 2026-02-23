import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { SampleController } from './api/sample.controller';
import { SampleCreateCommand } from './service/command/create/sample.create.command';
import { SampleRepository } from './infrastructure/sample.repository';

@Module({
  imports: [
    CqrsModule,
    // TypeOrmModule.forFeature([SampleDbEntity])
  ],
  controllers: [SampleController],
  providers: [SampleCreateCommand,
    {
      provide: 'ISampleRepository',
      useClass: SampleRepository,
    }
  ],
})
export class SampleModule {}
