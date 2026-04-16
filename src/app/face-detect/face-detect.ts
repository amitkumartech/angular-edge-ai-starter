import { Component, ElementRef, NgZone, ViewChild } from '@angular/core';
import * as tf from '@tensorflow/tfjs';
import * as blazeface from '@tensorflow-models/blazeface';
import { setWasmPaths } from '@tensorflow/tfjs-backend-wasm';

@Component({
  selector: 'app-face-detect',
  standalone: true, // Assuming standalone based on your imports
  imports: [],
  templateUrl: './face-detect.html',
  styleUrl: './face-detect.css',
})
export class FaceDetect {
  private model!: blazeface.BlazeFaceModel;
  @ViewChild('imageElement') imageElement!: ElementRef<HTMLImageElement>;
  @ViewChild('canvasElement') canvasElement!: ElementRef<HTMLCanvasElement>;

  imageUrl: string | null = null;
  isProcessing = false;
  faces: any[] = []; // Initialize as empty array
  displaySize = { width: 0, height: 0 };

  constructor(private ngZone: NgZone) {}

  async ngOnInit(): Promise<void> {
    await this.loadBlazeFace();
  }

  async loadBlazeFace() {
    try {
      setWasmPaths('wasm/');
      await tf.setBackend('wasm');
      await tf.ready();
      this.model = await blazeface.load();
      console.log('BlazeFace Model Loaded');
    } catch (error) {
      console.error('Error loading BlazeFace model:', error);
    }
  }

async detectFaces() {
  if (this.imageElement && this.model) {
    const img = this.imageElement.nativeElement;

    // 1. Sync canvas to the VISUAL size of the image on screen
    this.displaySize = { 
      width: img.clientWidth, 
      height: img.clientHeight 
    };
    
    const canvas = this.canvasElement.nativeElement;
    canvas.width = img.clientWidth;
    canvas.height = img.clientHeight;

    // 2. Run detection on the raw image
    const predictions = await this.model.estimateFaces(img, false);

    this.ngZone.run(() => {
      this.faces = predictions;
      this.isProcessing = false;
      // 3. Draw with a slight delay to ensure canvas is ready
      setTimeout(() => this.drawBoxes(), 0);
    });
  }
}

drawBoxes() {
  const canvas = this.canvasElement.nativeElement;
  const ctx = canvas.getContext('2d');
  const img = this.imageElement.nativeElement;
  if (!ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Calculate the scale between natural pixels and display pixels
  const scaleX = img.clientWidth / img.naturalWidth;
  const scaleY = img.clientHeight / img.naturalHeight;

  this.faces.forEach((face: any) => {
    // BlazeFace coordinates are relative to naturalWidth/Height
    const startX = face.topLeft[0] * scaleX;
    const startY = face.topLeft[1] * scaleY;
    const endX = face.bottomRight[0] * scaleX;
    const endY = face.bottomRight[1] * scaleY;

    ctx.strokeStyle = '#2563eb'; // blue-600
    ctx.lineWidth = 3;
    ctx.strokeRect(startX, startY, endX - startX, endY - startY);
  });
}


  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;

    const file = input.files[0];
    this.faces = [];
    this.isProcessing = true;

    if (this.imageUrl) {
      URL.revokeObjectURL(this.imageUrl);
    }
    this.imageUrl = URL.createObjectURL(file);
  }

  onImageLoad() {
    this.detectFaces();
  }
}
