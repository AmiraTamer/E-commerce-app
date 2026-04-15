import { Component, inject, OnInit, signal } from '@angular/core';
import { Product } from '../../core/models/product.interface';
import { ProductsService } from '../../core/services/products.service';
import { RouterLink } from "@angular/router";
import { CartService } from '../../core/auth/services/cart.service';
import { Cart } from '../cart/models/cart.interface';

@Component({
  selector: 'app-all-products',
  imports: [RouterLink],
  templateUrl: './all-products.component.html',
  styleUrl: './all-products.component.css',
})
export class AllProductsComponent implements OnInit{
  private readonly productsService = inject(ProductsService);
      private readonly cartService = inject(CartService);
  
    cartDetails = signal<Cart>({} as Cart);
  
  

  ProductsList = signal<Product[]>([]) ;

    getDiscount(product: Product): number {
  return Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100);
}

ngOnInit(): void {
      this.getAllProductsData();
    }


  getAllProductsData(){
    this.productsService.getAllProducts().subscribe({
      next:(res)=>{
        console.log(res);
        this.ProductsList.set(res.data) 
      },
      error:(err)=>{
        console.log(err);
      }

    });
  }


    addToCart(id:string):void{
        this.cartService.addProductToCart(id).subscribe({
        next:(res)=>{
          console.log(res);
          this.cartDetails.set(res.data);
          if (res.status === 'success') {
          this.cartService.cartCount.set(res.numOfCartItems);
        }
        },
        error:(err)=>{
          console.log(err);
        },
  
      });
      }
}
