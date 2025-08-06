import { IProjectConfig } from './interface/project-config.interface';

const initConfig = (): IProjectConfig => ({
  env: process.env.NODE_ENV ?? 'local',
  port: parseInt(process.env.APP_PORT ?? '3000', 10),
  context: process.env.APP_CONTEXT ?? 'context',
  organization: process.env.ORG ?? 'org',
  app: process.env.APP_NAME ?? 'mf',
  serviceName: process.env.SERVICE_NAME ?? 'be',
  logLevel: process.env.LOG_LEVEL ?? 'debug',
});

export const defaultProjectConfig = (): { default: IProjectConfig } => ({ default: initConfig() });
