import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductsService } from '../../core/services/products.service';
import { Product } from '../../core/models/product.interface';
import { FlowbiteService } from '../../core/services/flowbite.service';
import { initFlowbite } from 'flowbite';
import { CartService } from '../../core/auth/services/cart.service';
import { Cart } from '../cart/models/cart.interface';
import { WishListService } from '../../core/auth/services/wish-list.service';


@Component({
  selector: 'app-details',
  imports: [RouterLink],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent implements OnInit{
  
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly productsService = inject(ProductsService);
  private readonly cartService = inject(CartService);
  private readonly wishListService = inject(WishListService);

  productDetails = signal<Product>( {} as Product);
  cartDetails = signal<Cart>({} as Cart);
  wishlistProducts = signal<Product[]>([]);

  constructor(private flowbiteService: FlowbiteService) {}

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
    this.activatedRoute.paramMap.subscribe((params)=>{
      this.getProductDetails(params.get('id')!);
    })
  }


  getDiscount(product: Product): number {
  return Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100);
}



  getProductDetails(id : string):void{
    this.productsService.getSpecificProduct(id).subscribe({
      next:(res)=> {
        console.log(res.data);
        this.productDetails.set(res.data);
      },
      error:(err)=> {
        console.log(err);
        
      },
    })
}


  addToCart(id:string):void{
      this.cartService.addProductToCart(id).subscribe({
      next:(res)=>{
        console.log(res);
        this.cartDetails.set(res.data);
        if (res.status === 'success') {
          this.cartService.cartCount.set(res.numOfCartItems)
        }
      },
      error:(err)=>{
        console.log(err);
      },

    });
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
        console.log('addToWishlist result',res,res.data.length);
        this.getWishlistData(); 
        if (res.status === 'success') {
          this.wishListService.wishlistCount.set(res.data.length)
        }
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

}


