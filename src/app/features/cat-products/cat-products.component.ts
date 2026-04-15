import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../core/models/product.interface';
import { ProductsService } from '../../core/services/products.service';
import { CategoriesService } from '../../core/services/categories.service';

@Component({
  selector: 'app-cat-products',
  templateUrl: './cat-products.component.html',
  styleUrl: './cat-products.component.css',
  imports: [RouterLink],
})
export class CatProductsComponent implements OnInit {

  private readonly route = inject(ActivatedRoute);
  private readonly productsService = inject(ProductsService);
  private readonly categoriesService = inject(CategoriesService);

  products = signal<Product[]>([]);
  chosenCategory = signal<any>(null);
  loading = signal<boolean>(false);

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const categoryId = params.get('id');

      if (categoryId) {
        this.getProductsByCategory(categoryId);
        this.getCategory(categoryId);
      }
    });
  }

  getProductsByCategory(categoryId: string) {
    this.loading.set(true);

    this.productsService.getAllProducts().subscribe({
      next: (res) => {
        const filtered = res.data.filter(
          (p: Product) => p.category?._id === categoryId
        );

        this.products.set(filtered);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  getCategory(categoryId: string) {
    this.categoriesService.getSpecificCategory(categoryId).subscribe({
      next: (res) =>{
        console.log(res);
        this.chosenCategory.set(res.data);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }


  getDiscount(product: Product): number {
    return Math.round(
      ((product.price - product.priceAfterDiscount) / product.price) * 100
    );
  }
}