import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  private readonly httpClient = inject(HttpClient);

  getAllCategories(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/api/v1/categories`);
  }

  getSpecificCategory(categoryId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/api/v1/categories/${categoryId}`);
  }

  getAllSubCategories(): Observable<any> {
  return this.httpClient.get(environment.baseUrl + `/api/v1/subcategories`);
}

  // el subcategories bta3t kol category
  getAllSubCategoriesOnCategory(categoryId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/api/v1/categories/${categoryId}/subcategories`);
  }

  
}
