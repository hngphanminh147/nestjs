import winston from 'winston';
import { ELogLevel } from '../logger.enum';

export interface ILogger {
  log(level: ELogLevel, message: string | Error, data?: ILogData, profile?: string): void;
  debug(message: string | Error, data?: ILogData, profile?: string): void;
  info(message: string | Error, data?: ILogData, profile?: string): void;
  warn(message: string | Error, data?: ILogData, profile?: string): void;
  error(message: string | Error, data?: ILogData, profile?: string): void;
  fatal(message: string | Error, data?: ILogData, profile?: string): void;
  emergency(message: string | Error, data?: ILogData, profile?: string): void;
  startProfile(id: string): void;
  startTimer(): winston.Profiler;
}

export interface ILog {
  timestamp: string; // Timestamp of the log entry
  level: ELogLevel; // Log level (info, warn, error, etc.)
  message: string; // Log message
  data: ILogData; // Log data
}

export interface ILogData {
  organization?: string; // Organization or project name
  context?: string; // Boundary context
  app?: string; // Application or microservice name
  sourceClass?: string; // Class name
  correlationId?: string; // Correlation ID for tracing requests
  error?: Error; // Error object if logging an error
  props?: NodeJS.Dict<any>; // Additional properties for structured logging
}
