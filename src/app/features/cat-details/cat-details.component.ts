import { CategoriesService } from './../../core/services/categories.service';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../core/models/product.interface';
import { Category } from '../../core/models/category.interface';

@Component({
  selector: 'app-cat-details',
  imports: [RouterLink],
  templateUrl: './cat-details.component.html',
  styleUrl: './cat-details.component.css',
})
export class CatDetailsComponent {
    private readonly activatedRoute = inject(ActivatedRoute);
  private readonly categoriesService = inject(CategoriesService);

  categoryDetails = signal<Category>( {} as Category)


  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params)=>{
      this.getCatDetails(params.get('id')!);
    })
  }


  getDiscount(product: Product): number {
  return Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100);
}

  totalPrice(){

  }

  getCatDetails(id : string):void{
    this.categoriesService.getSpecificCategory(id).subscribe({
      next:(res)=> {
        console.log(res.data);
        this.categoryDetails.set(res.data);
      },
      error:(err)=> {
        console.log(err);
        
      },
    })
}
}
