import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaceDetectWithSignals } from './face-detect-with-signals';

describe('FaceDetectWithSignals', () => {
  let component: FaceDetectWithSignals;
  let fixture: ComponentFixture<FaceDetectWithSignals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FaceDetectWithSignals]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FaceDetectWithSignals);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
