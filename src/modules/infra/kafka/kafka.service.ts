import { ContextStorageService } from '@infra/context/context-storage.service';
import { ILogger } from '@infra/logger/interfaces';
import { LOGGER_KEY } from '@infra/logger/logger.constants';
import {
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { DiscoveryService, Reflector } from '@nestjs/core';
import { EKafkaMode, IKafkaConfig } from './kafka.interface';
import { KafkaJS } from '@confluentinc/kafka-javascript';
import { IKafkaEventPattern, KAFKA_EVENT_PATTERN_KEY } from './kafka-event-pattern.decorator';
import { CLS_ID } from 'nestjs-cls';
import { v4 } from 'uuid';
import { KafkaContext } from './kafka.context';

@Injectable()
export class KafkaService implements OnModuleInit, OnModuleDestroy {
  private producer: KafkaJS.Producer | null = null;
  private consumers: Map<string, KafkaJS.Consumer> = new Map<string, KafkaJS.Consumer>();

  constructor(
    @Inject(LOGGER_KEY) private readonly logger: ILogger,
    private readonly reflector: Reflector,
    private readonly discoveryService: DiscoveryService,
    private readonly contextStorageService: ContextStorageService,
    private readonly config: IKafkaConfig,
  ) {}

  async onModuleInit() {
    this.logger.info('KafkaService initializing');
    if (this.config.mode !== EKafkaMode.CONSUMER) {
      this.logger.info('KafkaService initializing consumer');
      await this.createProducer();
    }
    if (this.config.mode !== EKafkaMode.PRODUCER) {
      this.logger.info('KafkaService initializing producer');
      await this.scanConsumerRegisters();
    }
  }

  async onModuleDestroy() {
    this.logger.info('KafkaService destroying');
    await this.disconnect();
    this.logger.info('KafkaService destroyed');
  }

  getConsumer(topic: string): KafkaJS.Consumer {
    if (!this.consumers.has(topic)) {
      throw new NotFoundException(`Consumer not found for topic ${topic}`);
    }
    return this.consumers.get(topic);
  }

  getConsumers(): Map<string, KafkaJS.Consumer> {
    return this.consumers;
  }

  getProducer(): KafkaJS.Producer {
    if (!this.producer) {
      throw new Error('Producer not created');
    }
    return this.producer;
  }

  async createProducer() {
    try {
      const config: KafkaJS.ProducerConstructorConfig = {
        'metadata.broker.list': this.config.brokers?.join(',') ?? 'localhost:9092',
        'client.id': `${this.config.clientId}-producer`,
        'security.protocol': this.config.securityProtocol,
      };

      if (this.config.sasl) {
        config['sasl.mechanisms'] = this.config.sasl.mechanism;
        config['sasl.username'] = this.config.sasl.username;
        config['sasl.password'] = this.config.sasl.password;
      }

      this.producer = new KafkaJS.Kafka().producer(config);
      await this.producer.connect();
      this.logger.info('KafkaService producer created successfully');
    } catch (error) {
      this.logger.error('KafkaService producer creation failed', error);
      throw new InternalServerErrorException('KafkaService producer creation failed', error);
    }
  }

  async scanConsumerRegisters() {
    const controllers = this.discoveryService.getControllers();
    const consumers = this.discoveryService.getProviders();
    const allWrappers = [...controllers, ...consumers];

    for (const wrapper of allWrappers) {
      if (!wrapper?.instance?.constructor) {
        continue;
      }
      const instance = wrapper.instance;

      const prototype = Object.getPrototypeOf(instance);
      const propertyNames = Object.getOwnPropertyNames(prototype).filter((name) => {
        try {
          return typeof prototype[name] === 'function' && name !== 'constructor';
        } catch (error) {
          return false;
        }
      });

      for (const methodName of propertyNames) {
        const handler = prototype[methodName];
        const metadata = this.reflector.get(KAFKA_EVENT_PATTERN_KEY, handler);
        if (metadata) {
          if (this.consumers.has(metadata.topic)) {
            this.logger.warn(`KafkaService consumer already subscribed to topic ${metadata.topic}`);
            continue;
          }

          await this.subscribeToTopic(
            metadata,
            async (messagePayload: KafkaJS.EachMessagePayload | KafkaJS.EachMessagePayload[]) => {
              const consumer = this.getConsumer(metadata.topic);
              if (Array.isArray(messagePayload)) {
                for (const message of messagePayload) {
                  await handler.call(instance, new KafkaContext(message, consumer));
                }
              } else {
                await handler.call(instance, new KafkaContext(messagePayload, consumer));
              }
            },
          );
        }
      }
    }
  }

  async subscribeToTopic(options: IKafkaEventPattern, handler: (message: KafkaJS.EachMessagePayload) => void) {
    const consumer = await this.createConsumer(options);

    const runPromise = consumer.run({
      eachMessage: async (message) => {
        try {
          const headers = message.message.headers || {};
          const requestId = headers['x-request-id']?.toString() || v4();

          await this.contextStorageService.run(async () => {
            this.contextStorageService.setContextId(requestId);
            await handler(message);
          });
        } catch (error) {
          this.logger.error('KafkaService consumer error', error);
          throw new InternalServerErrorException('KafkaService consumer error', error);
        }
      },
    });

    runPromise.catch((error) => {
      this.logger.error('KafkaService consumer error', error);
    });
  }

  async createConsumer(options: IKafkaEventPattern) {
    const { topic, autoCommit } = options;
    try {
      const metadataBrokerList = this.config.brokers?.join(',') ?? 'localhost:9092';

      const config: KafkaJS.ConsumerConstructorConfig = {
        'group.id': this.config.consumerGroupId,
        'client.id': `${this.config.clientId}-consumer`,
        'metadata.broker.list': metadataBrokerList,
        'security.protocol': this.config.securityProtocol,
        'enable.auto.commit': autoCommit,
        kafkaJS: {
          groupId: this.config.consumerGroupId,
          fromBeginning: true,
        },
      };

      if (this.config.sasl) {
        config['sasl.mechanisms'] = this.config.sasl.mechanism;
        config['sasl.username'] = this.config.sasl.username;
        config['sasl.password'] = this.config.sasl.password;
      }

      const consumer = new KafkaJS.Kafka().consumer(config);
      await consumer.connect();
      this.logger.info('KafkaService consumer created successfully');

      await consumer.subscribe({ topic });
      this.logger.info(`KafkaService consumer subscribed to topic ${topic} successfully`);
      this.consumers.set(topic, consumer);
      return consumer;
    } catch (error) {
      this.logger.error('KafkaService consumer creation failed', error);
      throw new InternalServerErrorException('KafkaService consumer creation failed', error);
    }
  }

  async sendMessage(topic: string, messages: string | object[]) {
    const producer = this.getProducer();
    if (typeof messages === 'string') {
      await producer.send({
        topic,
        messages: [{ value: messages }],
      });
    } else {
      await producer.send({
        topic,
        messages: messages.map((message) => ({ value: JSON.stringify(message) })),
      });
    }
  }

  async disconnect() {
    const disconnectPromises = [];

    if (this.producer) {
      disconnectPromises.push(this.producer.disconnect());
    }
    for (const consumer of this.consumers.values()) {
      disconnectPromises.push(consumer.disconnect());
    }

    await Promise.all(disconnectPromises);
    this.consumers.clear();
    this.producer = null;
    this.logger.info('KafkaService disconnected successfully');
  }
}
