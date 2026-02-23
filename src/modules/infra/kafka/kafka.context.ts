import { KafkaJS } from '@confluentinc/kafka-javascript';

export class KafkaContext<T = any> {
  constructor(
    private readonly payload: KafkaJS.EachMessagePayload,
    private readonly consumer: KafkaJS.Consumer,
  ) {}

  getPayload(): KafkaJS.EachMessagePayload {
    return this.payload;
  }

  getConsumer(): KafkaJS.Consumer {
    return this.consumer;
  }

  getTopic(): string {
    return this.payload.topic;
  }

  getPartition(): number {
    return this.payload.partition;
  }

  getOffset(): string {
    return this.payload.message.offset;
  }

  getMessage(): KafkaJS.Message {
    return this.payload.message;
  }
}
