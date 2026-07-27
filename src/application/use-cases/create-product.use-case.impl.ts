import { Injectable, Inject } from '@nestjs/common';
import {
  ICreateProductUseCase,
  CreateProductInput,
} from '../ports/in/create-product.use-case';
import { IProductRepositoryPort } from '../ports/out/product-repository.port';
import { IEventPublisherPort } from '../ports/out/event-publisher.port';
import { ProductEntity } from '../../domain/entities/product.entity';

@Injectable()
export class CreateProductUseCase implements ICreateProductUseCase {
  constructor(
    @Inject('IProductRepositoryPort')
    private readonly productRepo: IProductRepositoryPort,
    @Inject('IEventPublisherPort')
    private readonly eventPublisher: IEventPublisherPort,
  ) {}

  async execute(input: CreateProductInput): Promise<ProductEntity> {
    const existing = await this.productRepo.findBySku(input.sku);
    if (existing) {
      throw new Error(`Product with SKU ${input.sku} already exists`);
    }

    const product = new ProductEntity(input);
    const saved = await this.productRepo.save(product);

    await this.eventPublisher.publish({
      eventName: 'product.created',
      aggregateId: saved.id,
      payload: { productId: saved.id, sku: saved.sku },
      occurredAt: new Date(),
    });

    return saved;
  }
}
