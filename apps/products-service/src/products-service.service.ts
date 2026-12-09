import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsServiceService {
  private readonly products = [
    {
      id: 1,
      name: 'Teclado mecânico',
      price: 250,
      stock: 10,
    },
    {
      id: 2,
      name: 'Mouse gamer',
      price: 150,
      stock: 20,
    },
    {
      id: 3,
      name: 'Monitor 24 polegadas',
      price: 850,
      stock: 5,
    },
  ];

  findAll() {
    return this.products;
  }

  findOne(id: number) {
    const findOneProduct = this.products.find((product) => product.id === id);

    return findOneProduct;
  }
}
