import { ErrorsInterceptor } from '@common/interceptors';
import { Logger, ValidationPipe, VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { ClsService } from 'nestjs-cls';
import { RequestIdInterceptor } from '@common/interceptors/request-id.interceptor';
import { ConfigService } from '@infra/config/config.service';
import { IProjectConfig } from '@infra/config/interface';
import { LoggerAdapterService } from '@infra/logger/logger.adapter.service';
import { AppModule } from './app.module';

const API_PREFIX = 'mf/api/';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.KAFKA,
  });

  const configService = app.get(ConfigService);
  const { port, serviceName } = configService.get<IProjectConfig>('default');

  app.use(helmet());
  app.useGlobalInterceptors(new ErrorsInterceptor());
  app.useGlobalPipes(new ValidationPipe());
  // app.setGlobalPrefix(API_PREFIX);
  app.enableVersioning({
    type: VersioningType.URI,
  });

  const config = new DocumentBuilder()
    .setTitle(process.env.npm_package_name)
    .setDescription(process.env.npm_package_description)
    .setVersion(process.env.npm_package_version)
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('apiDocs', app, document);

  app.useGlobalInterceptors(new RequestIdInterceptor(app.get(ClsService)));
  app.useLogger(app.get(LoggerAdapterService));

  await app.listen(port);
  Logger.log(`🚀 ${serviceName} is running on: http://localhost:${port}/${API_PREFIX}`);
}
bootstrap();
