import {
  Controller,
  Get,
  Post,
  Param,
  Query,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ICreateProductUseCase } from '../../../application/ports/in/create-product.use-case';
import { IGetProductUseCase } from '../../../application/ports/in/get-product.use-case';
import { IListProductsUseCase } from '../../../application/ports/in/list-products.use-case';
import { CreateProductDto } from '../dto/create-product.dto';
import { ProductResponseDto } from '../dto/product-response.dto';

@Controller('products')
export class ProductController {
  constructor(
    private readonly createProductUseCase: ICreateProductUseCase,
    private readonly getProductUseCase: IGetProductUseCase,
    private readonly listProductsUseCase: IListProductsUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateProductDto) {
    const product = await this.createProductUseCase.execute(dto);
    return ProductResponseDto.fromEntity(product);
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    const product = await this.getProductUseCase.execute(id);
    return ProductResponseDto.fromEntity(product);
  }

  @Get()
  async list(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('category') category?: string,
    @Query('search') search?: string,
  ) {
    const result = await this.listProductsUseCase.execute({ page, limit, category, search });
    return {
      ...result,
      data: result.data.map(ProductResponseDto.fromEntity),
    };
  }
}
