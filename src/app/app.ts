import { Component, inject, signal } from '@angular/core';
import { UserForm } from './components/user-form/user-form';
import { HoroscopeResult } from './components/horoscope-result/horoscope-result';
import { Horoscope as HoroscopeService } from './services/horoscope';
import { Horoscope as HoroscopeModel, UserFormData } from './models/horoscope';
import { Weather as WeatherService } from './services/weather';
import { DatePipe } from '@angular/common';
import { DestroyRef } from '@angular/core';

@Component({
  imports: [UserForm, HoroscopeResult, DatePipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private horoscopeService = inject(HoroscopeService);
  protected weatherService = inject(WeatherService);
  horoscope = signal<HoroscopeModel | null>(null);

  now = signal(new Date());

  constructor() {
    const id = setInterval(() => this.now.set(new Date()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(id));
  }

  onFormSubmit(data: UserFormData) {
    this.weatherService.loadWeather(data.location);
    this.horoscope.set(
      this.horoscopeService.calculateHoroscope(data.birthDate, data.name)
    );
  }
}