import { Category } from "./category";

export interface Product {
  "id": number,
  "name": string,
  "description": string,
  "price": number,
  "quantity": number,
  "size": string,
  "color": string,
  "brand": string,
  "gender": string,
  "category": Category,
  "image": string
}
