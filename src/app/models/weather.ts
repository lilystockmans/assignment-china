export interface CurrentConditions {
  datetime: string;
  temp: number;
  conditions: string;
  humidity: number;
  windspeed: number;
  icon: string; // e.g. 'clear-day', 'rain', 'partly-cloudy-day', 'cloudy', 'wind'
}

export interface Weather {
  resolvedAddress: string;
  timezone?: string;
  currentConditions: CurrentConditions;
}