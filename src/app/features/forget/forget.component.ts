import { AuthService } from './../../core/auth/services/auth.service';
import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { Router } from '@angular/router';

@Component({
  selector: 'app-forget',
  imports: [RouterLink , ReactiveFormsModule],
  templateUrl: './forget.component.html',
  styleUrl: './forget.component.css',
})
export class ForgetComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  step = signal<number>(1);


  email : FormControl = new FormControl("" ,[Validators.required]);
  code : FormControl = new FormControl("" ,[Validators.required]);
  password : FormControl = new FormControl("" ,[Validators.required]);


  submitEmail(e:Event):void{
    e.preventDefault();

    if(this.email.valid){

      const data = {     // el object elly hayrooh ll BE
        email : this.email.value
      };

      //send data to API

      this.authService.forgetPassword(data).subscribe({
        next:(res)=>{
          console.log(res);
          
          this.step.set(2);
        }
      });
    }
  }
  
  
  submitCode(e:Event):void{
    e.preventDefault();

    if(this.code.valid){
      const data = {
        resetCode : this.code.value
      };

      this.authService.verifyCode(data).subscribe({
        next:(res)=>{
          console.log(res);
          
          this.step.set(3);
        }
      });
    }
  }
  
  submitPassword(e:Event):void{
    e.preventDefault();
    
    if(this.password.valid){
      const data = {
        email : this.email.value,
        newPassword : this.password.value
      };

      this.authService.resetPassword(data).subscribe({
        next:(res)=>{
          console.log(res);
          this.router.navigate(['/login']);
        }
      })
    }

  }
}
