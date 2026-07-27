import { Injectable, Inject } from '@nestjs/common';
import {
  IListProductsUseCase,
  ListProductsInput,
  PaginatedResult,
} from '../ports/in/list-products.use-case';
import { IProductRepositoryPort } from '../ports/out/product-repository.port';
import { ProductEntity } from '../../domain/entities/product.entity';

@Injectable()
export class ListProductsUseCase implements IListProductsUseCase {
  constructor(
    @Inject('IProductRepositoryPort')
    private readonly productRepo: IProductRepositoryPort,
  ) {}

  async execute(input: ListProductsInput): Promise<PaginatedResult<ProductEntity>> {
    const page = input.page || 1;
    const limit = input.limit || 10;
    const skip = (page - 1) * limit;

    const filter = {
      category: input.category,
      isActive: input.isActive,
      search: input.search,
      minPrice: input.minPrice,
      maxPrice: input.maxPrice,
      skip,
      take: limit,
    };

    const [data, total] = await Promise.all([
      this.productRepo.findAll(filter),
      this.productRepo.count(filter),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}
