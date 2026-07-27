import { ProductEntity } from '../../../domain/entities/product.entity';

export interface CreateProductInput {
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  sku: string;
}

export interface ICreateProductUseCase {
  execute(input: CreateProductInput): Promise<ProductEntity>;
}
