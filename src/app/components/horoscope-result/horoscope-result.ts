import { Component, input } from '@angular/core';
import { Horoscope } from '../../models/horoscope';

@Component({
  imports: [],
  selector: 'app-horoscope-result',
  styleUrl: './horoscope-result.css',
  templateUrl: './horoscope-result.html',
})
export class HoroscopeResult {
  result = input<Horoscope | null>(null);
}
