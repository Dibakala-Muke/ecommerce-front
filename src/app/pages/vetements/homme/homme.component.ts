import { ProductService } from './../../../services/product.service';
import { response } from 'express';
import { CategoryService } from '../../../services/category.service';
import { Category } from './../../../models/category';
import { Component, inject } from '@angular/core';
import { NgFor } from '@angular/common';
import { Product } from '../../../models/product';

@Component({
  selector: 'app-homme',
  imports: [NgFor],
  templateUrl: './homme.component.html',
})
export class HommeComponent {
  categoryService: CategoryService = inject(CategoryService)
  ProductService: ProductService = inject(ProductService)

  categories: Category[] = []
  products: Product[] = []

  current_page: number = 1
  last_page: number = 1

  constructor(){
    this.loadata()
  }

  loadata(){
    this.categoryService.getCategories().subscribe({
      next: (response) => {
        this.categories = response.data
      }
    })

    this.ProductService.getProducts().subscribe({
      next: (response) => {
        this.products = response.data
        this.current_page = response.meta.current_page
        this.last_page = response.meta.last_page
        console.log("Data : ", this.products)
      }
    })
  }
}
