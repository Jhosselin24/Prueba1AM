import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CameraWebService {

  stream: MediaStream | null = null;

  // 📸 abrir cámara (pide permiso automáticamente)
  async startCamera(video: HTMLVideoElement) {

    this.stream = await navigator.mediaDevices.getUserMedia({
      video: true
    });

    video.srcObject = this.stream;
    video.play();
  }

  // 📸 tomar foto desde video
  takePhoto(video: HTMLVideoElement): string {

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(video, 0, 0);

    return canvas.toDataURL('image/png');
  }

  // 🛑 cerrar cámara
  stopCamera() {
    this.stream?.getTracks().forEach(track => track.stop());
  }
}