import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ProductsServiceService } from './products-service.service';

@Controller()
export class ProductsServiceController {
  constructor(private readonly productsService: ProductsServiceService) {}

  @MessagePattern('products.findAll')
  findAll() {
    return this.productsService.findAll();
  }

  @MessagePattern('products.findOne')
  findOne(@Payload() data: { id: number }) {
    return this.productsService.findOne(data.id);
  }
}
