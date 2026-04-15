import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly httpClient = inject(HttpClient);

  cartCount = signal<number>(0);

  //orders
  createCashOrder(cardId : string , data:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl + `/api/v1/orders/${cardId}` , data);
  }

  createVisaOrder(cardId : string , data:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl + `/api/v1/orders/checkout-session/${cardId}?url=${environment.url}` , data);
  }


  // cart
  addProductToCart(prodId : string):Observable<any>{
    return this.httpClient.post(environment.baseUrl + `/api/v2/cart` , { productId: prodId });
  }

  getLoggedUserCart():Observable<any>{
    return this.httpClient.get(environment.baseUrl + `/api/v2/cart`);
  }

  removeProductItem(id:string):Observable<any>{
    return this.httpClient.delete(environment.baseUrl + `/api/v2/cart/${id}` );
  }

  updateCartCount(id:string , count:number):Observable<any>{
    return this.httpClient.put(environment.baseUrl + `/api/v2/cart/${id}`,{
      count : count
    });
  }

   clearCart():Observable<any>{
    return this.httpClient.delete(environment.baseUrl + `/api/v2/cart` );
  }
}
