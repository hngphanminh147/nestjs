import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SimpleEntity, ChildEntity } from './entities';
import { SimpleController } from './simple.controller';
import { SimpleRepository } from './simple.repository';
import { SimpleService } from './simple.service';

@Module({
  imports: [TypeOrmModule.forFeature([SimpleEntity, ChildEntity])],
  controllers: [SimpleController],
  providers: [SimpleService, SimpleRepository],
})
export class MemeModule {}
