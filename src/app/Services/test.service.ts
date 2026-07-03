import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TestService {

  private apiUrl = 'https://dummyjson.com/products';

  constructor(private http: HttpClient) {}

  // Get all products
  getPosts() {
    return this.http.get(this.apiUrl);
  }

  // Get one product by ID
  getProductById(id: number) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

}