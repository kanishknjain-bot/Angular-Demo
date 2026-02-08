import { Injectable } from '@angular/core';
import {
  Router, Resolve,
  RouterStateSnapshot,
  ActivatedRouteSnapshot
} from '@angular/router';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrdersResolver {
  resolve() {
    return [
      {id : 1, item : "Laptop", price : 1234.5},
      {id : 2, item : "Phone", price : 2345}
    ]
  }
}
