import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then(c => c.HomeComponent),
    title: 'Home Page'
  },
  {
    path: 'shop',
    loadComponent: () =>
      import('./features/shop/shop.component').then(c => c.ShopComponent),
    title: 'Shop Page'
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./features/categories/categories.component').then(c => c.CategoriesComponent),
    title: 'Categories Page'
  },
  {
    path: 'brands',
    loadComponent: () =>
      import('./features/brands/brands.component').then(c => c.BrandsComponent),
    title: 'Brands Page'
  },
  {
    path: 'wishlist',
    loadComponent: () =>
      import('./features/wishlist/wishlist.component').then(c => c.WishlistComponent),
    title: 'Wishlist Page'
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./features/cart/cart.component').then(c => c.CartComponent),
    title: 'Cart Page'
  },
  {
    path: 'details',
    loadComponent: () =>
      import('./features/details/details.component').then(c => c.DetailsComponent),
    title: 'Details Page'
  },
  {
    path: 'checkout',
    loadComponent: () =>
      import('./features/checkout/checkout.component').then(c => c.CheckoutComponent),
    title: 'CheckOut Page'
  },
  {
    path: 'orders',
    loadComponent: () =>
      import('./features/orders/orders.component').then(c => c.OrdersComponent),
    title: 'Orders Page'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/login/login.component').then(c => c.LoginComponent),
    title: 'Login Page'
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/register/register.component').then(c => c.RegisterComponent),
    title: 'Register Page'
  },
  {
    path: 'forget',
    loadComponent: () =>
      import('./features/forget/forget.component').then(c => c.ForgetComponent),
    title: 'Forget Password Page'
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/notfound/notfound.component').then(c => c.NotfoundComponent),
    title: 'Not Found Page'
  }
];