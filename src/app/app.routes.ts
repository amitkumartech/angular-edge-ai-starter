import { Routes } from '@angular/router';
import { FaceDetectWithSignals } from './face-detect-with-signals/face-detect-with-signals';
import { ImageClassifier } from './image-classifier/image-classifier';

export const routes: Routes = [
  {
    path: 'face-detect',
    component: FaceDetectWithSignals,
  },
  {
    path: 'image-classification',
    component: ImageClassifier,
  },
  {
    path: '**',
    redirectTo: 'image-classification', // fallback
  },
];
