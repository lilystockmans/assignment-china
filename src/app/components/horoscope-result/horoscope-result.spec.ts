import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HoroscopeResult } from './horoscope-result';

describe('HoroscopeResult', () => {
  let component: HoroscopeResult;
  let fixture: ComponentFixture<HoroscopeResult>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HoroscopeResult],
    }).compileComponents();

    fixture = TestBed.createComponent(HoroscopeResult);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
