import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';

// Register WASM backend
import '@tensorflow/tfjs-backend-wasm';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [RouterOutlet, RouterModule],
})
export class App {}
