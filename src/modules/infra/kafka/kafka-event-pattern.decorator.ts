import { InternalServerErrorException, SetMetadata } from '@nestjs/common';

export const KAFKA_EVENT_PATTERN_KEY = Symbol('KAFKA_EVENT_PATTERN_KEY');

export interface IKafkaEventPattern {
  topic: string;
  autoCommit?: boolean;
  sessionTimeout?: number;
  heartbeatInterval?: number;
}

export const KafkaEventPattern = (pattern: IKafkaEventPattern) => {
  if (!pattern.topic) {
    throw new InternalServerErrorException('Topic is required');
  }

  return SetMetadata(KAFKA_EVENT_PATTERN_KEY, pattern);
};
