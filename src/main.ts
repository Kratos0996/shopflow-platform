import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ProductModule } from './presentation/rest/product.module';

async function bootstrap() {
  const app = await NestFactory.create(ProductModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.enableCors();
  app.setGlobalPrefix('api/v1');

  await app.listen(process.env.PORT || 3000);
  console.log(`Catalog service running on port ${process.env.PORT || 3000}`);
}
bootstrap();
