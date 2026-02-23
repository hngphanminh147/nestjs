import { Injectable } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { SampleCreateRequestWrapper } from './sample.create.wrapper';
import { SampleCreateResponse } from './sample.create.response';
import { SampleRepository } from '../../../infrastructure/sample.repository';

@Injectable()
@CommandHandler(SampleCreateRequestWrapper)
export class SampleCreateCommand implements ICommandHandler<SampleCreateRequestWrapper, SampleCreateResponse> {
  constructor(
    public readonly request: SampleCreateRequestWrapper,
    private readonly sampleRepository: SampleRepository,
  ) {}

  async execute(command: SampleCreateRequestWrapper): Promise<SampleCreateResponse> {
    return this.sampleRepository.create(command.request, { createdBy: 'system' });
  }
}
