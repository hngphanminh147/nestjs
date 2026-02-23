import { EKafkaMode, EKafkaSaslMechanism, EKafkaSecurityProtocol, IKafkaConfig } from './kafka.interface';

const initConfig = (): IKafkaConfig => ({
  isGlobal: true,
  brokers: process.env.KAFKA_BROKERS?.split(',') ?? ['localhost:9092'],
  consumerGroupId: process.env.KAFKA_CONSUMER_GROUP_ID ?? 'default-consumer-group',
  clientId: process.env.KAFKA_CLIENT_ID ?? 'default-client-id',
  mode: (process.env.KAFKA_MODE as EKafkaMode) ?? EKafkaMode.CONSUMER,
  sessionTimeout: parseInt(process.env.KAFKA_SESSION_TIMEOUT ?? '30000', 10),
  heartbeatInterval: parseInt(process.env.KAFKA_HEARTBEAT_INTERVAL ?? '3000', 10),
  securityProtocol: (process.env.KAFKA_SECURITY_PROTOCOL as EKafkaSecurityProtocol) ?? EKafkaSecurityProtocol.PLAINTEXT,
  sasl: {
    username: process.env.KAFKA_SASL_USERNAME,
    password: process.env.KAFKA_SASL_PASSWORD,
    mechanism: (process.env.KAFKA_SASL_MECHANISM as EKafkaSaslMechanism) ?? EKafkaSaslMechanism.PLAIN,
  },
});

export const kafkaConfig = (): { kafka: IKafkaConfig } => ({ kafka: initConfig() });
