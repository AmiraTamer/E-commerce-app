import { Product } from './../../core/models/product.interface';
import { Component, inject, signal } from '@angular/core';
import { ProductsService } from '../../core/services/products.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-products-categories',
  imports: [RouterLink],
  templateUrl: './products-categories.component.html',
  styleUrl: './products-categories.component.css',
})
export class ProductsCategoriesComponent {
  private readonly productsService = inject(ProductsService);

  catProductList = signal<Product[]>([]) ;

    getDiscount(product: Product): number {
  return Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100);
}

  getCatProducts(id:string){
    this.productsService.getProductsBySubCategory(id).subscribe({
      next:(res)=>{
        console.log(res);
        this.catProductList.set(res.data) 
      },
      error:(err)=>{
        console.log(err);
      }

    });
  }
}
