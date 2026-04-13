import * as tf from '@tensorflow/tfjs';
import * as mobilenet from '@tensorflow-models/mobilenet';

// 1. THIS IS THE CRITICAL LINE: It registers 'wasm' in the TFJS registry
import '@tensorflow/tfjs-backend-wasm'; 

// 2. Import this to tell TFJS where to find the actual .wasm files
import { setWasmPaths } from '@tensorflow/tfjs-backend-wasm';
import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root'
})
export class AiService {
 
}
