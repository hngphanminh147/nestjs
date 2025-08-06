export enum ELogLevel {
  EMERGENCY = 'emergency', // One or more systems are unusable, or a critical failure has occurred.
  FATAL = 'fatal', // A fatal error that causes the application to crash or become unusable and requires immediate attention.
  ERROR = 'error', // An error that prevents the application from functioning correctly.
  WARN = 'warn', // A warning that something unexpected happened, but the application is still functioning.
  INFO = 'info', // Informational messages that highlight the progress of the application.
  DEBUG = 'debug', // Debugging messages that provide detailed information for troubleshooting.
}
