export enum EKafkaMode {
  CONSUMER = 'consumer',
  PRODUCER = 'producer',
  DEFAULT = 'default',
}

export enum EKafkaSecurityProtocol {
  PLAINTEXT = 'plaintext',
  SSL = 'ssl',
  SASL_PLAINTEXT = 'sasl_plaintext',
  SASL_SSL = 'sasl_ssl',
}

export enum EKafkaPartitionAssignmentStrategy {
  RANGE = 'range',
  ROUNDROBIN = 'roundrobin',
  STICKY = 'sticky',
  COOPERATIVE_STICKY = 'cooperative-sticky',
}

export enum EKafkaSaslMechanism {
  PLAIN = 'PLAIN',
  SCRAM_SHA_256 = 'SCRAM-SHA-256',
  SCRAM_SHA_512 = 'SCRAM-SHA-512',
}

export interface IKafkaConfig {
  isGlobal?: boolean;
  brokers?: string[];
  consumerGroupId?: string;
  clientId?: string;
  mode?: EKafkaMode;
  sessionTimeout?: number;
  heartbeatInterval?: number;
  securityProtocol?: EKafkaSecurityProtocol;
  sasl?: {
    username: string;
    password: string;
    mechanism: EKafkaSaslMechanism;
  };
  autoCommit?: boolean;
  partitionAssignmentStrategy?: EKafkaPartitionAssignmentStrategy;
}
