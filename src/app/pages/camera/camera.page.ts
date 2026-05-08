import { Component, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-camera',
  templateUrl: './camera.page.html',
  standalone: true,
  imports: [CommonModule, IonContent, IonButton]
})
export class CameraPage {

  @ViewChild('video', { static: false })
  video!: ElementRef<HTMLVideoElement>;

  photo: string | null = null;
  stream: MediaStream | null = null;

  // 🎥 abrir cámara (pide permiso)
  async openCamera() {

    this.stream = await navigator.mediaDevices.getUserMedia({
      video: true
    });

    this.video.nativeElement.srcObject = this.stream;
    this.video.nativeElement.play();
  }

  // 📸 tomar foto
  capture() {

    const canvas = document.createElement('canvas');

    const video = this.video.nativeElement;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(video, 0, 0);

    this.photo = canvas.toDataURL('image/png');

    // guardar
    const photos = JSON.parse(localStorage.getItem('photos') || '[]');
    photos.unshift(this.photo);
    localStorage.setItem('photos', JSON.stringify(photos));

    // apagar cámara
    this.stream?.getTracks().forEach(t => t.stop());
  }

  loadPhotos() {
    return JSON.parse(localStorage.getItem('photos') || '[]');
  }
}