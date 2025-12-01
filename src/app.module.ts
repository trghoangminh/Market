import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './infrastructure/prisma/prisma.module';
import { ProductController } from './api/product/product.controller';
import { ProductService } from './application/product/product.service';
import { PrismaProductRepository } from './infrastructure/product/prisma-product.repository';
import { ProductRepository } from './domain/product/product.repository.interface';

@Module({
  imports: [PrismaModule],
  controllers: [AppController, ProductController],
  providers: [
    AppService,
    ProductService,
    {
      provide: ProductRepository,
      useClass: PrismaProductRepository,
    },
  ],
})
export class AppModule {}
