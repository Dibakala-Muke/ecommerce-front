import { inject, Injectable } from '@angular/core';
import { BASE_URL } from '../app.tokens';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product';
import { Response } from '../models/response';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  baseUrl = inject(BASE_URL)
  http = inject(HttpClient)

  constructor() { }

  getProducts(){
    return this.http.get<Response<Product[]>>(`${this.baseUrl}/products/`)
  }
}
