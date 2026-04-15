import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toasterService = inject(ToastrService)


  return next(req).pipe(catchError((err)=>{

    // show error ---- toaster
    toasterService.error(err.error.message , 'FreshCart' , { progressBar:true , closeButton:true})
    return throwError(()=>err)
  }))
};
