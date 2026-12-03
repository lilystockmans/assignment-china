

export interface UserFormData {
  name: string;
  birthDate: string; // 'YYYY-MM-DD' from <input type="date">
  location: string;
}

export interface Horoscope {
  name?: string;
  birthYear: number;
  zodiacYear: number; // adjusted for Chinese New Year cutoff
  sign: string;       // e.g. 'Monkey'
  chineseChar: string;
  element: string;    // e.g. 'Wood'
  elementChar: string;
  traits: string[];
  description: string;
  age: number;
  ageChar: string;
  imageUrl: string; // zodiac images
  quote: string;
  force: 'Yin' | 'Yang';
  forceChar: string; // '阴' or '阳'
}