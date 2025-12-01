import { Product } from './product.entity';

export abstract class ProductRepository {
  abstract create(data: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product>;
  abstract findAll(): Promise<Product[]>;
  abstract findById(id: number): Promise<Product | null>;
  abstract update(
    id: number,
    data: Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>>,
  ): Promise<Product>;
  abstract remove(id: number): Promise<void>;
}


