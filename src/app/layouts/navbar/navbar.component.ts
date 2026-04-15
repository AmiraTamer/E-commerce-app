import { WishListService } from './../../core/auth/services/wish-list.service';
import { Category } from './../../core/models/category.interface';
import { Component, computed, inject, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, NgClass } from "@angular/common";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { CategoriesService } from '../../core/services/categories.service';
import { AuthService } from '../../core/auth/services/auth.service';
import { CartService } from '../../core/auth/services/cart.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  imports: [NgClass, RouterLink, RouterLinkActive],
})
export class NavbarComponent {
  private readonly categoriesService = inject(CategoriesService);
  private readonly authService = inject(AuthService);
  private readonly cartSevice = inject(CartService);
  private readonly wishListService = inject(WishListService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);

  cartCount = computed(()=>this.cartSevice.cartCount());
  wishCount = computed(()=>this.wishListService.wishlistCount())

  logged = computed( ()=> this.authService.isLogged());  // computed ---> signal

  categoriesList = signal<Category[]>([])

  isMenuOpened: boolean = false;

  openSideNav(): void {
    this.isMenuOpened = true;
    console.log('Menu opened:', this.isMenuOpened);
  }

  closeSideNav(): void {
    this.isMenuOpened = false;
    console.log('Menu closed:', this.isMenuOpened);
  }

  ngOnInit(): void {
    this.getCategoriesData();

    if (isPlatformBrowser(this.pLATFORM_ID)) {

      this.getCartCount();
      this.getWishListCount();
      if (localStorage.getItem('freshToken')) {
      this.authService.isLogged.set(true);   
    }
    }
  }

  getCategoriesData():void{
      this.categoriesService.getAllCategories().subscribe({
        next:(res)=>{
        console.log(' cat results ',res);
        this.categoriesList.set(res.data);
      },
      error:(err)=>{
        console.log(err);
      },
      })
    }


    logOut():void{
      this.authService.signOut();
    }


    getCartCount():void{
      this.cartSevice.getLoggedUserCart().subscribe({
        next:(res)=>{
        this.cartSevice.cartCount.set(res.numOfCartItems);          
        }
      })
    }


    getWishListCount():void{
      this.wishListService.getLoggedUserWishlist().subscribe({
        next:(res)=>{
        this.wishListService.wishlistCount.set(res.data.length);          
        }
      })
    }

}