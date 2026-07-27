import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ProductController } from './controllers/product.controller';
import { CreateProductUseCase } from '../../application/use-cases/create-product.use-case.impl';
import { GetProductUseCase } from '../../application/use-cases/get-product.use-case.impl';
import { ListProductsUseCase } from '../../application/use-cases/list-products.use-case.impl';
import { PrismaProductRepository } from '../../infrastructure/adapters/persistence/prisma/prisma-product.repository';
import { PrismaService } from '../../infrastructure/adapters/persistence/prisma/prisma.service';
import { RabbitMQEventPublisher } from '../../infrastructure/adapters/messaging/rabbitmq-event-publisher';
import { LoggingMiddleware } from '../../infrastructure/middleware/logging.middleware';
import { CorrelationIdMiddleware } from '../../infrastructure/middleware/correlation-id.middleware';
import { APP_FILTER } from '@nestjs/core';
import { GlobalExceptionFilter } from '../../infrastructure/middleware/error-handler.middleware';
import appConfig from '../../infrastructure/config/env.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [appConfig],
      isGlobal: true,
    }),
  ],
  controllers: [ProductController],
  providers: [
    // Use cases
    { provide: 'ICreateProductUseCase', useClass: CreateProductUseCase },
    { provide: 'IGetProductUseCase', useClass: GetProductUseCase },
    { provide: 'IListProductsUseCase', useClass: ListProductsUseCase },

    // Implementaciones concretas para los puertos
    CreateProductUseCase,
    GetProductUseCase,
    ListProductsUseCase,

    // Adapters (infrastructure)
    { provide: 'IProductRepositoryPort', useClass: PrismaProductRepository },
    { provide: 'IEventPublisherPort', useClass: RabbitMQEventPublisher },
    PrismaProductRepository,
    RabbitMQEventPublisher,
    PrismaService,

    // Global exception filter
    { provide: APP_FILTER, useClass: GlobalExceptionFilter },
  ],
})
export class ProductModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggingMiddleware, CorrelationIdMiddleware)
      .forRoutes('*');
  }
}
