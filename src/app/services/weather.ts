import { Service, signal, computed } from '@angular/core';
import { Weather as WeatherModel } from '../models/weather';

const WEATHER_GIFS: Record<string, string> = {
  'clear-day': 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNGYxMDVrNDVxZDZtbG13bjZxbWtoZDVvejRvNGc4YWU1aHpqZDR3aCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/loUqCMSfXHcsVb3cUZ/giphy.gif',
  'clear-night': 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdDV3bjM1NnVrdGRpYWFiaXVoa2FyeDRsZWdzeGdlOW52dWZtcXYwcCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/aaTz9fnXkzoQ/giphy.gif',
  'rain': 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcW5nenFmOWplZWR2b3gwYmdzdnNjdHJxaHMxazgxcHBnc2VkazRyOSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/DctTRRQJTwOU4QvOB1/giphy.gif',
  'wind': 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaDltc2l1ejl6N28xN3I2bnljNjVnbG52ZWhrZ3k2ZWV4eGJhYm9rNCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/maJwVB74NsV8Y/giphy.gif',
  'cloudy': 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZTY5dXl1aG9mNThlbWdtdnJwYmF5MXRnYzJqZHQ3NHdiMmJ5dHB2eCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Q9APoGZyIwXfYhbn5P/giphy.gif',
  'partly-cloudy-day': 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaDRsZGQxMzQybHhzc2llNGQzNTJhNWc4aXVrdmpvY2o2bXgwYnR4YSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/PIh4laWJlz9bq/giphy.gif',
  'partly-cloudy-night': 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNjV2cnZzOWwyZ3FmdTZzMm53a3d1aTIydGFnYnN5NDc3bjRvMTloeiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/nV5l2SFsU93ckaWlyn/giphy.gif',
};

@Service()
export class Weather {
  private readonly apiKey = 'P9J7ZGZ9SBGSZQTDBMT86WNN3';

  // Signals exposed as read-only to components
  private _weather = signal<WeatherModel | null>(null);
  private _loading = signal(false);
  private _error = signal<string | null>(null);

  readonly weather = this._weather.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly weatherGif = computed(() => {
    const icon = this._weather()?.currentConditions.icon;
    return icon ? (WEATHER_GIFS[icon] ?? 'weather/cloudy.gif') : '';
  });

  async loadWeather(location: string): Promise<void> {
    const cleanLocation = location.trim();
    if (!cleanLocation) return;

    this._loading.set(true);
    this._error.set(null);

    try {
      const url =
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/` +
        `${encodeURIComponent(cleanLocation)}?unitGroup=metric&include=current&key=${this.apiKey}&contentType=json`;

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Weather API error (${response.status})`);
      }

      const data: WeatherModel = await response.json();
      this._weather.set(data);
    } catch (err) {
      this._weather.set(null);
      this._error.set('Could not load weather for that location.');
    } finally {
      this._loading.set(false);
    }
  }
}