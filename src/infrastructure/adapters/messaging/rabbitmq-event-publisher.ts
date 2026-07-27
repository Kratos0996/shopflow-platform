import { Injectable } from '@nestjs/common';
import { ClientProxy, ClientProxyFactory, Transport } from '@nestjs/microservices';
import { IEventPublisherPort, DomainEvent } from '../../../application/ports/out/event-publisher.port';

@Injectable()
export class RabbitMQEventPublisher implements IEventPublisherPort {
  private client: ClientProxy;

  constructor() {
    this.client = ClientProxyFactory.create({
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RABBITMQ_URL || 'amqp://localhost:5672'],
        queue: 'catalog_events',
        queueOptions: { durable: true },
      },
    });
  }

  async publish(event: DomainEvent): Promise<void> {
    await this.client.emit(event.eventName, event).toPromise();
  }

  async publishMany(events: DomainEvent[]): Promise<void> {
    await Promise.all(events.map((event) => this.publish(event)));
  }
}
