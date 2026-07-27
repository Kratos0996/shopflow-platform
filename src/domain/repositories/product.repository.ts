import { ProductEntity } from '../entities/product.entity';

export interface IProductRepository {
  save(product: ProductEntity): Promise<ProductEntity>;
  findById(id: string): Promise<ProductEntity | null>;
  findBySku(sku: string): Promise<ProductEntity | null>;
  findAll(filter?: ProductFilter): Promise<ProductEntity[]>;
  update(id: string, product: Partial<ProductEntity>): Promise<ProductEntity>;
  delete(id: string): Promise<void>;
  count(filter?: ProductFilter): Promise<number>;
}

export interface ProductFilter {
  category?: string;
  isActive?: boolean;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  skip?: number;
  take?: number;
}
