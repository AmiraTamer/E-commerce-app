import { Routes } from '@angular/router';
import { authGuard } from './core/auth/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then(c => c.HomeComponent),
    title: 'Home Page'
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./features/categories/categories.component').then(c => c.CategoriesComponent),
    title: 'Categories Page'
  },{
    path: 'catDetails/:id',
    loadComponent: () =>
      import('./features/cat-details/cat-details.component').then(c => c.CatDetailsComponent),
    title: 'Categories Page'
  },
  {
  path: 'categories/:id',
  loadComponent: () =>
    import('./features/cat-products/cat-products.component')
      .then(c => c.CatProductsComponent),
  title: 'Category Products Page'
},
  {
    path: 'brands',
    loadComponent: () =>
      import('./features/brands/brands.component').then(c => c.BrandsComponent),
    title: 'Brands Page'
  },
   {
    path: 'brands/:id',
    loadComponent: () =>
      import('./features/sub-brand/sub-brand.component').then(c => c.SubBrandComponent),
    title: 'Brand Products Page'
  },
  {
    path: 'contactUs',
    loadComponent: () =>
      import('./features/contact-us/contact-us.component').then(c => c.ContactUsComponent),
    title: 'contactUs Page'
  },
  {
    path: 'wishlist',
    loadComponent: () =>
      import('./features/wishlist/wishlist.component').then(c => c.WishlistComponent),
    title: 'Wishlist Page',
    canActivate:[authGuard]
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./features/cart/cart.component').then(c => c.CartComponent),
    title: 'Cart Page',
    canActivate:[authGuard]
  },
  {
    path: 'details/:id/:slug',
    loadComponent: () =>
      import('./features/details/details.component').then(c => c.DetailsComponent),
    title: 'Details Page'
  },
  {
    path: 'checkout/:id',
    loadComponent: () =>
      import('./features/checkout/checkout.component').then(c => c.CheckoutComponent),
    title: 'CheckOut Page',
    canActivate:[authGuard]
  },
  {
    path: 'allorders',
    loadComponent: () =>
      import('./features/orders/orders.component').then(c => c.OrdersComponent),
    title: 'Orders Page',
    canActivate:[authGuard]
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
  path: 'subCats/:id',
    loadComponent: () =>
      import('./features/sub-cats/sub-cats.component').then(c => c.SubCatsComponent),
    title: 'subCategories Page'
  },
  {
   path: 'products',
    loadComponent: () =>
      import('./features/all-products/all-products.component').then(c => c.AllProductsComponent),
    title: 'All Products Page'
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/notfound/notfound.component').then(c => c.NotfoundComponent),
    title: 'Not Found Page'
  }
];