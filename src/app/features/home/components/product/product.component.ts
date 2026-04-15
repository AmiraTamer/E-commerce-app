import { WishListService } from './../../../../core/auth/services/wish-list.service';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../../core/auth/services/cart.service';
import { Product } from './../../../../core/models/product.interface';
import { ProductsService } from './../../../../core/services/products.service';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css',
})
export class ProductComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  private readonly cartService = inject(CartService);
  private readonly wishListService = inject(WishListService);
  private readonly toastrService = inject(ToastrService);

  productsList = signal<Product[]>([]) ;
  ngOnInit(): void {
    this.getProductsData();
  }

  getDiscount(product: Product): number {
  return Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100);
}
  getProductsData():void{
    this.productsService.getAllProducts().subscribe({
      next:(res)=>{
        console.log(res);
        this.productsList.set(res.data);
      },
      error:(err)=>{
        console.log(err);
      }
    });
  }


  addToCart(id:string):void{
    if (localStorage.getItem('freshToken')) {
       this.cartService.addProductToCart(id).subscribe({
      next:(res)=>{
        console.log(res);
        if (res.status === 'success') {
          this.cartService.cartCount.set(res.numOfCartItems)
          this.toastrService.success(res.message, 'FreshCart', { progressBar: true, closeButton: true });
        }

      },
      error:(err)=>{
        console.log(err);
      },

    });
    }else{
      this.toastrService.warning("login First", 'FreshCart', { progressBar: true, closeButton: true });

    }
  }

   addToWishlist(id:string):void{
      this.wishListService.addProdToWishlist(id).subscribe({
      next:(res)=>{
        console.log(res);
        if (res.status === 'success') {
          this.wishListService.wishlistCount.set(res.data.length);
        }
      },
      error:(err)=>{
        console.log(err);
      },

    });
    }

}
