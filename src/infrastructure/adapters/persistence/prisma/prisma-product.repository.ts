import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { ProductEntity } from '../../../../domain/entities/product.entity';
import { IProductRepository, ProductFilter } from '../../../../domain/repositories/product.repository';

@Injectable()
export class PrismaProductRepository implements IProductRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(product: ProductEntity): Promise<ProductEntity> {
    const data = product.toJSON();
    const created = await this.prisma.product.create({ data });
    return this.mapToEntity(created);
  }

  async findById(id: string): Promise<ProductEntity | null> {
    const product = await this.prisma.product.findUnique({ where: { id } });
    return product ? this.mapToEntity(product) : null;
  }

  async findBySku(sku: string): Promise<ProductEntity | null> {
    const product = await this.prisma.product.findUnique({ where: { sku } });
    return product ? this.mapToEntity(product) : null;
  }

  async findAll(filter?: ProductFilter): Promise<ProductEntity[]> {
    const where: any = {};

    if (filter?.category) where.category = filter.category;
    if (filter?.isActive !== undefined) where.isActive = filter.isActive;
    if (filter?.search) {
      where.OR = [
        { name: { contains: filter.search, mode: 'insensitive' } },
        { description: { contains: filter.search, mode: 'insensitive' } },
      ];
    }
    if (filter?.minPrice || filter?.maxPrice) {
      where.price = {};
      if (filter.minPrice) where.price.gte = filter.minPrice;
      if (filter.maxPrice) where.price.lte = filter.maxPrice;
    }

    const products = await this.prisma.product.findMany({
      where,
      skip: filter?.skip || 0,
      take: filter?.take || 10,
      orderBy: { createdAt: 'desc' },
    });

    return products.map(this.mapToEntity);
  }

  async update(id: string, data: Partial<ProductEntity>): Promise<ProductEntity> {
    const updated = await this.prisma.product.update({
      where: { id },
      data: { ...data, updatedAt: new Date() },
    });
    return this.mapToEntity(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.product.delete({ where: { id } });
  }

  async count(filter?: ProductFilter): Promise<number> {
    const where: any = {};
    if (filter?.category) where.category = filter.category;
    if (filter?.isActive !== undefined) where.isActive = filter.isActive;
    return this.prisma.product.count({ where });
  }

  private mapToEntity(data: any): ProductEntity {
    return new ProductEntity({
      id: data.id,
      name: data.name,
      description: data.description,
      price: Number(data.price),
      stock: data.stock,
      category: data.category,
      sku: data.sku,
      isActive: data.isActive,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    });
  }
}
