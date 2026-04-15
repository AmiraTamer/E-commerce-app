import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductsService } from '../../core/services/products.service';
import { Product } from '../../core/models/product.interface';
import { Brand } from '../../core/models/brand.interface';
import { BrandsService } from '../../core/services/brands.service';

@Component({
  selector: 'app-sub-brand',
  templateUrl: './sub-brand.component.html',
  styleUrl: './sub-brand.component.css',
  imports: [RouterLink],
})
export class SubBrandComponent implements OnInit {

  private readonly route = inject(ActivatedRoute);
  private readonly productsService = inject(ProductsService);
  private readonly brandsService = inject(BrandsService);


  chosenBrand = signal<Brand | null>(null);
  BrandProdList = signal<Product[]>([]);
  loading = signal<boolean>(false);

  ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    const brandId = params.get('id');

    if (brandId) {
      this.getSpecificBrand(brandId);  
      this.getProductsByBrand(brandId);
    }
  });
}


getSpecificBrand(brandId: string): void {
  this.brandsService.getSpecificBrand(brandId).subscribe({
    next: (res) => {
      this.chosenBrand.set(res.data);
    },
    error: (err) => {
      console.log(err);
    }
  });
}

  getProductsByBrand(brandId: string): void {
    this.loading.set(true);

    this.productsService.getAllProducts().subscribe({
      next: (res) => {

        const filtered = res.data.filter(
          (p: Product) => p.brand?._id === brandId
        );

        this.BrandProdList.set(filtered);
        this.loading.set(false);
      },

      error: (err) => {
        console.log(err);
        this.loading.set(false);
      }
    });
  }

  getDiscount(product: Product): number {
    return Math.round(
      ((product.price - product.priceAfterDiscount) / product.price) * 100
    );
  }
}
