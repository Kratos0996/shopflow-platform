import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IGetProductUseCase } from '../ports/in/get-product.use-case';
import { IProductRepositoryPort } from '../ports/out/product-repository.port';
import { ProductEntity } from '../../domain/entities/product.entity';

@Injectable()
export class GetProductUseCase implements IGetProductUseCase {
  constructor(
    @Inject('IProductRepositoryPort')
    private readonly productRepo: IProductRepositoryPort,
  ) {}

  async execute(id: string): Promise<ProductEntity> {
    const product = await this.productRepo.findById(id);
    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    return product;
  }
}
