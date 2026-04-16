import {
  Component,
  ElementRef,
  OnInit,
  ViewChild,
  NgZone
} from '@angular/core';

import * as tf from '@tensorflow/tfjs';
import * as mobilenet from '@tensorflow-models/mobilenet';

// Register WASM backend
import '@tensorflow/tfjs-backend-wasm';
import { setWasmPaths } from '@tensorflow/tfjs-backend-wasm';

@Component({
  selector: 'app-image-classifier',
  imports: [],
  templateUrl: './image-classifier.html',
  styleUrl: './image-classifier.css',
})
export class ImageClassifier implements OnInit {

  constructor(private ngZone: NgZone) { }

  @ViewChild('imageElement') imageElement!: ElementRef<HTMLImageElement>;

  imageUrl: string | null = null;
  predictions: { className: string; probability: number }[] = [];
  isProcessing = false;

  private model!: mobilenet.MobileNet;

  async ngOnInit(): Promise<void> {
    console.log('App initialized');
    await this.loadModel();
  }

  // ✅ File Upload Handler (Clean + State-driven)
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;

    const file = input.files[0];

    // Reset UI state
    this.predictions = [];
    this.isProcessing = true;

    // Create preview
    this.imageUrl = URL.createObjectURL(file);
  }

  // ✅ Trigger prediction when image is loaded
  onImageLoad() {
    this.runPrediction();
  }

  // ✅ Run inference (WASM safe)
  async runPrediction() {
    if (!this.model || !this.imageElement) return;

    const img = this.imageElement.nativeElement;

    console.log('Running prediction...');

    try {
      const results = await this.model.classify(img);

      // 🔥 CRITICAL: Run inside Angular zone
      this.ngZone.run(() => {
        this.predictions = [...results]; // new reference
        this.isProcessing = false;
      });

      console.log('Predictions:', results);
    } catch (err) {
      console.error('Prediction error:', err);

      this.ngZone.run(() => {
        this.isProcessing = false;
      });
    }
  }

  // ✅ Load model with WASM backend
  async loadModel() {
    try { 
      setWasmPaths('wasm/');

      await tf.setBackend('wasm');
      await tf.ready();

      console.log('Backend:', tf.getBackend()); // should be 'wasm'

      this.model = await mobilenet.load();

      console.log('Model loaded');
    } catch (error) {
      console.error('Model load error:', error);
    }
  }
}