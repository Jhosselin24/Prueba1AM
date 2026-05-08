import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonText,
  IonCard,
  IonCardContent,
  IonSpinner
} from '@ionic/angular/standalone';

import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SupabaseService } from '../../services/supabase.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonText,
    IonCard,
    IonCardContent,
    IonSpinner
  ]
})
export class LoginPage {

  email = '';
  password = '';
  mensaje = '';
  loading = false;

  constructor(
    private supabaseService: SupabaseService,
    private router: Router
  ) {}

  async login() {

    this.mensaje = '';

    if (!this.email || !this.password) {
      this.mensaje = 'Completa todos los campos';
      return;
    }

    this.loading = true;

    const { error } = await this.supabaseService.login(
      this.email,
      this.password
    );

    this.loading = false;

    if (error) {
      this.mensaje = error.message;
      return;
    }

    // ✅ REDIRECCIÓN CORRECTA (TABS)
    this.router.navigateByUrl('/tabs/home');
  }

  async register() {

    this.mensaje = '';

    if (!this.email || !this.password) {
      this.mensaje = 'Completa todos los campos';
      return;
    }

    this.loading = true;

    const { error } = await this.supabaseService.register(
      this.email,
      this.password
    );

    this.loading = false;

    if (error) {
      this.mensaje = error.message;
      return;
    }

    this.mensaje = 'Usuario registrado correctamente';
  }
}