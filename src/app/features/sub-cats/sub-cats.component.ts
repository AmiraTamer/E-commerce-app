import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CategoriesService } from '../../core/services/categories.service';
import { Category } from '../../core/models/category.interface';

@Component({
  selector: 'app-sub-cats',
  imports: [RouterLink],
  templateUrl: './sub-cats.component.html',
  styleUrl: './sub-cats.component.css',
})
export class SubCatsComponent implements OnInit {
  private readonly categoriesService = inject(CategoriesService);
  private readonly activatedRoute = inject(ActivatedRoute);

  // ✅ الـ id جاي من الـ URL   /subCats/6439d58a0049ad0b52b9003f
  private categoryId = this.activatedRoute.snapshot.params['id'];

  // ✅ signal للـ category details (الاسم والصورة في الـ header)
  categoryDetails = signal<Partial<Category>>({});

  // ✅ signal لقائمة الـ subcategories
  subCategoriesList = signal<Category[]>([]);

  ngOnInit(): void {
    this.getCategoryDetails(); // ← جيب اسم وصورة الـ category
    this.getSubCategories();   // ← جيب الـ subcategories بتاعتها
  }

  getCategoryDetails(): void {
    this.categoriesService.getSpecificCategory(this.categoryId).subscribe({
      next: (res) => {
        this.categoryDetails.set(res.data);
      },
      error: (err) => console.log(err),
    });
  }

  getSubCategories(): void {
    this.categoriesService.getAllSubCategories().subscribe({
      next: (res) => {
        this.subCategoriesList.set(res.data);
      },
      error: (err) => console.log(err),
    });
  }
}