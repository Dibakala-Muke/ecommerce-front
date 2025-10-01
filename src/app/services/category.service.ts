import { inject, Injectable } from '@angular/core';
import { BASE_URL } from '../app.tokens';
import { HttpClient } from '@angular/common/http';
import { Response } from '../models/response';
import { Category } from '../models/category';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  baseUrl = inject(BASE_URL)
  http: HttpClient = inject(HttpClient)

  constructor() { }

  getCategories(){
    return this.http.get<Response<Category[]>>(`${this.baseUrl}/categories/`)
  }

}
