import { ILogger } from '@infra/logger/interfaces';
import { LOGGER_KEY } from '@infra/logger/logger.constants';
import { Controller, Get, Inject } from '@nestjs/common';

@Controller('health')
export class HealthController {
  constructor(@Inject(LOGGER_KEY) private readonly logger: ILogger) {}

  @Get()
  check() {
    this.logger.info('Health check endpoint hit');
    return { message: 'ok', status: 200 };
  }
}
