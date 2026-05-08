import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class OpenLibraryService {

  private baseUrl = 'https://openlibrary.org';

  constructor(private http: HttpClient) {}

  // 🔎 BUSCAR LIBROS
  searchBooks(query: string) {
    return this.http.get(
      `${this.baseUrl}/search.json?q=${query}`
    );
  }

  // 📄 DETALLE DE LIBRO
  getBook(olid: string) {
    return this.http.get(
      `${this.baseUrl}/works/${olid}.json`
    );
  }
}