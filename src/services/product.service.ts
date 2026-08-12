import { Product } from '../models/product.model';

export class ProductService {
  private static products: Product[] = [
    { id: 'p1', name: 'Next.js Enterprise Suite', category: 'Software', price: 299.99, inStock: true },
    { id: 'p2', name: 'TypeScript Microservice Guide', category: 'Book', price: 49.99, inStock: true }
  ];

  public static getProducts(): Product[] {
    return this.products;
  }

  public static getProductById(id: string): Product | undefined {
    return this.products.find(p => p.id === id);
  }
}
