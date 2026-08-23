import { HttpInterceptorFn } from '@angular/common/http';

export const httpInterceptor: HttpInterceptorFn = (req, next) => {
    const newReq = req.clone({
        setHeaders: {
            Authorization: ""
        }
    });

    return next(newReq)
}