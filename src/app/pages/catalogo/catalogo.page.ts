import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonInput,
  IonButton,
  IonCard,
  IonCardContent,
  IonSpinner
} from '@ionic/angular/standalone';

import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-catalogo',
  templateUrl: './catalogo.page.html',
  styleUrls: ['./catalogo.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonItem,
    IonInput,
    IonButton,
    IonCard,
    IonCardContent,
    IonSpinner,
    CommonModule,
    FormsModule
  ]
})
export class CatalogoPage implements OnInit {

  search: string = '';
  books: any[] = [];
  loading: boolean = false;
  error: string = '';

  private API = 'https://openlibrary.org/search.json?q=';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {}

  // ✅ INPUT FUNCIONANDO BIEN
  onSearch(event: any) {
    this.search = event.detail?.value ?? '';
  }

  buscar() {

    const query = this.search.trim();

    if (!query) {
      this.books = [];
      return;
    }

    this.loading = true;
    this.error = '';

    this.http.get<any>(`${this.API}${encodeURIComponent(query)}`)
      .subscribe({
        next: (res) => {
          console.log('RESPUESTA API:', res);

          this.books = res?.docs ?? [];

          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.error = 'Error al cargar libros';
          this.loading = false;
        }
      });
  }

  verDetalle(book: any) {

    if (!book?.key) return;

    const id = book.key.replace('/works/', '');

    this.router.navigate(['/detalle', id]);
  }
}