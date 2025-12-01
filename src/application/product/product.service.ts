import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductRepository } from '../../domain/product/product.repository.interface';
import { CreateProductDto } from './dto/create-product.dto';
import { Product } from '../../domain/product/product.entity';

@Injectable()
export class ProductService {
  constructor(private readonly productRepository: ProductRepository) {}

  create(dto: CreateProductDto): Promise<Product> {
    return this.productRepository.create({
      name: dto.name,
      price: dto.price,
    } as Product);
  }

  findAll(): Promise<Product[]> {
    return this.productRepository.findAll();
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productRepository.findById(id);
    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    return product;
  }

  async update(id: number, dto: Partial<CreateProductDto>): Promise<Product> {
    await this.findOne(id);
    return this.productRepository.update(id, dto as Product);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.productRepository.remove(id);
  }
}


