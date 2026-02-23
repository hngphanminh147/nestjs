import { Body, Controller, Post } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { SampleCreateRequest } from '../service/command/create/sample.create.request';
import { SampleCreateRequestWrapper } from '../service/command/create';

@Controller('cqrs')
export class SampleController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post('sample')
  async createSample(@Body() createSampleRequest: SampleCreateRequest) {
    return this.commandBus.execute(new SampleCreateRequestWrapper(createSampleRequest));
  }
}
