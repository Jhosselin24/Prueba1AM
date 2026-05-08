import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonSpinner,
  IonCard,
  IonCardContent
} from '@ionic/angular/standalone';

import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.page.html',
  styleUrls: ['./detalle.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonSpinner,
    IonCard,
    IonCardContent
  ]
})
export class DetallePage implements OnInit {

  book: any;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit() {

    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.error = 'ID no válido';
      this.loading = false;
      return;
    }

    this.getBook(id);
  }

  getBook(id: string) {

    const API = `https://openlibrary.org/works/${id}.json`;

    this.http.get<any>(API).subscribe({
      next: (res) => {
        this.book = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'Error al cargar el detalle';
        this.loading = false;
      }
    });
  }
}