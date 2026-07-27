export interface ProductCreatedEvent {
  eventName: 'product.created';
  aggregateId: string;
  payload: {
    productId: string;
    sku: string;
    name: string;
    price: number;
  };
  occurredAt: Date;
}
