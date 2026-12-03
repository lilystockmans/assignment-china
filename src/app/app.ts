import { Component, inject, signal } from '@angular/core';
import { UserForm } from './components/user-form/user-form';
import { HoroscopeResult } from './components/horoscope-result/horoscope-result';
import { Horoscope as HoroscopeService } from './services/horoscope';
import { Horoscope as HoroscopeModel, UserFormData } from './models/horoscope';

@Component({
  imports: [UserForm, HoroscopeResult],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private horoscopeService = inject(HoroscopeService);
  horoscope = signal<HoroscopeModel | null>(null);

  onFormSubmit(data: UserFormData) {
    this.horoscope.set(
      this.horoscopeService.calculateHoroscope(data.birthDate, data.name)
    );
  }
}