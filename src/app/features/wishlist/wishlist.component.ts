import { isPlatformBrowser } from '@angular/common';
import { WishListService } from './../../core/auth/services/wish-list.service';
import { Component, inject, OnInit, signal, PLATFORM_ID } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Product } from '../../core/models/product.interface';
import { CartService } from '../../core/auth/services/cart.service';
import { Cart } from '../cart/models/cart.interface';

@Component({
  selector: 'app-wishlist',
  imports: [RouterLink],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css',
})
export class WishlistComponent implements OnInit{
private readonly cartService = inject(CartService);
  private readonly wishListService = inject(WishListService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);

  wishlistProducts = signal<Product[]>([]);
  cartDetails = signal<Cart[]>([]);
  inCart = false;

  ngOnInit(): void {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      this.getWishlistData();
    }
  }

  getWishlistData(): void {
    this.wishListService.getLoggedUserWishlist().subscribe({
      next: (res) => {
        console.log('wishlist data:', res.data);
        this.wishlistProducts.set(res.data);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  
  addToWishlist(id: string): void {
    this.wishListService.addProdToWishlist(id).subscribe({
      next: (res) => {
        console.log('addToWishlist result',res);
        this.getWishlistData(); 
        this.wishListService.wishlistCount.set(res.data.length);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  removeFromWishlist(id: string): void {
    this.wishListService.removeProdFromWishList(id).subscribe({
      next: (res) => {
        this.getWishlistData();
        this.wishListService.wishlistCount.set(res.data.length);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }


  addToCart(id:string):void{
      this.cartService.addProductToCart(id).subscribe({
      next:(res)=>{
        console.log(res);
        this.cartDetails.set(res.data);
        this.cartService.cartCount.set(res.numOfCartItems);
        this.inCart = true;
      },
      error:(err)=>{
        console.log(err);
      },

    });
    }

}