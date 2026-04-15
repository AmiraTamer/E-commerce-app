import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CartService } from '../../core/auth/services/cart.service';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent implements OnInit{
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  checkOut : FormGroup = this.fb.group({
    shippingAddress : this.fb.group({
      details:["" , [Validators.required]],
      phone:["" , [Validators.required]],
      city:["" , [Validators.required]],
    }),
  });

  cartId = signal<string>("");
  flag = signal<string>('cash');


  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.getCartId();
  }


    getCartId():void{
      this.activatedRoute.paramMap.subscribe((params)=>{
      console.log(params.get('id'));  

      this.cartId.set(params.get('id')!);
    });
    }



    submitForm():void{
      if (this.checkOut.valid) {
        if (this.flag() === 'cash') {
          console.log('cash');
          this.cartService.createCashOrder(this.cartId() , this.checkOut.value).subscribe({
            next:(res)=>{
              console.log(res);

              if (res.status === 'success') {
                //navigate all orders
                this.router.navigate(['/allorders']);
              }
            }
          });
        }else{
          console.log('visa');
          this.cartService.createVisaOrder(this.cartId() , this.checkOut.value).subscribe({
            next:(res)=>{
              console.log(res);
              //open url
              if (res.status === 'success') {
                //navigate all orders
                window.open(res.session.url , '_self');
              }

            }
          });
        }
        
      }
    }



    changeFlag(el :HTMLInputElement):void{
      this.flag.set(el.value);
    }

}
