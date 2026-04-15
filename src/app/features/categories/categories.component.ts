import { Component, inject, signal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { CategoriesService } from '../../core/services/categories.service';
import { Category } from '../../core/models/category.interface';

@Component({
  selector: 'app-categories',
  imports: [RouterLink],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css',
})
export class CategoriesComponent {
  private readonly categoriesService = inject(CategoriesService);


  categoriesList = signal<Category[]>([]) ;


    ngOnInit(): void {
      this.getCategoriesData();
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

}
