import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProductRepository } from '../../domain/product/product.repository.interface';
import { Product } from '../../domain/product/product.entity';

@Injectable()
export class PrismaProductRepository implements ProductRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
    return this.prisma.product.create({
      data: {
        name: data.name,
        price: data.price,
      },
    }) as unknown as Product;
  }

  async findAll(): Promise<Product[]> {
    return this.prisma.product.findMany() as unknown as Product[];
  }

  async findById(id: number): Promise<Product | null> {
    return this.prisma.product.findUnique({
      where: { id },
    }) as unknown as Product | null;
  }

  async update(
    id: number,
    data: Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>>,
  ): Promise<Product> {
    return this.prisma.product.update({
      where: { id },
      data,
    }) as unknown as Product;
  }

  async remove(id: number): Promise<void> {
    await this.prisma.product.delete({
      where: { id },
    });
  }
}


