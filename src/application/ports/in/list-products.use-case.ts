import { ProductEntity } from '../../../domain/entities/product.entity';

export interface ListProductsInput {
  category?: string;
  isActive?: boolean;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface IListProductsUseCase {
  execute(input: ListProductsInput): Promise<PaginatedResult<ProductEntity>>;
}
