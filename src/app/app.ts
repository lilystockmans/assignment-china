import { Component, inject, signal } from '@angular/core';
import { UserForm } from './components/user-form/user-form';
import { HoroscopeResult } from './components/horoscope-result/horoscope-result';
import { Horoscope as HoroscopeService } from './services/horoscope';
import { Horoscope as HoroscopeModel, UserFormData } from './models/horoscope';
import { Weather as WeatherService } from './services/weather';
import { DatePipe } from '@angular/common';
import { DestroyRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [UserForm, HoroscopeResult, DatePipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private horoscopeService = inject(HoroscopeService);
  protected weatherService = inject(WeatherService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  shareUrl = signal('');
  horoscope = signal<HoroscopeModel | null>(null);

  now = signal(new Date());

  constructor() {
    const id = setInterval(() => this.now.set(new Date()), 1000);
    const params = new URLSearchParams(window.location.search);
    const birthDate = params.get('birthDate');
    if (birthDate) {
      this.onFormSubmit({
        name: params.get('name') ?? '',
        birthDate,
        location: params.get('location') ?? '',
      });
    }
    inject(DestroyRef).onDestroy(() => clearInterval(id));
  }

  onFormSubmit(data: UserFormData) {
    this.weatherService.loadWeather(data.location);
    this.horoscope.set(
      this.horoscopeService.calculateHoroscope(data.birthDate, data.name)
    );

    // Update browser URL without reloading
    this.router.navigate([], {
      queryParams: {
        name: data.name || null,
        birthDate: data.birthDate,
        location: data.location || null,
      },
    });

    // Build full shareable URL
    const params = new URLSearchParams();
    if (data.name) params.set('name', data.name);
    params.set('birthDate', data.birthDate);
    if (data.location) params.set('location', data.location);
    this.shareUrl.set(`${window.location.origin}${window.location.pathname}?${params.toString()}`);
  }
}