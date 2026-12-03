import { Service } from '@angular/core';
import { Horoscope as HoroscopeModel } from '../models/horoscope';

interface SignDetail {
  chineseChar: string;
  traits: string[];
  description: string;
  imageUrl: string;
  quotes: string[];
}

const SIGNS = [
  'Monkey',  // 0 (e.g. 2004)
  'Rooster', // 1
  'Dog',     // 2
  'Pig',     // 3
  'Rat',     // 4
  'Ox',      // 5
  'Tiger',   // 6
  'Rabbit',  // 7
  'Dragon',  // 8
  'Snake',   // 9
  'Horse',   // 10
  'Goat',    // 11
];

const SIGN_DETAILS: Record<string, SignDetail> = {
  Rat: {
    chineseChar: '鼠',
    imageUrl: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3NHNraGE3cDZva3dzcmFsOGM3a3VjNjFxMnQ0ODBscWRzMHFoc3h2OSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/aXbRgqrSBaZgVuW4gK/giphy.gif',
    traits: ['Quick-witted', 'Resourceful', 'Adaptable'],
    description: 'Clever and observant, you spot opportunities others miss and adapt fast to change.',
    quotes: ['Small steps every day lead to big wins.', 'Your clever mind always finds a way.', 'Stay curious and good luck follows.']
  },
  Ox: {
    chineseChar: '牛',
    imageUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYmVweDFiNjFlZXllMTEwMHd4eDVsa2c1cGM2eGE3d3BvMWtnMzA2ZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3o6Zt7T5hpR9f3jrS8/giphy.gif',
    traits: ['Dependable', 'Patient', 'Determined'],
    description: 'Steady and hardworking, you build lasting results through patience and quiet strength.',
    quotes: ['Slow and steady wins the race.', 'Patience turns hard work into gold.', 'Your quiet strength moves mountains.']
  },
  Tiger: {
    chineseChar: '虎',
    imageUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZWw2NHdwMXNncXdoOXlhZGkyaHM0eWQ3Z2hvaWF5MmV5Y3M1c3JvZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/2aWffTkQImI93IwE72/giphy.gif',
    traits: ['Brave', 'Competitive', 'Confident'],
    description: 'Bold and energetic, you meet challenges head-on and inspire people around you.',
    quotes: ['Be bold enough to start before you are ready.', 'Courage opens doors fear keeps shut.', 'Lead with heart and others will follow.']
  },
  Rabbit: {
    chineseChar: '兔',
    imageUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaTNyaGFkdjRnMzF4bHNkeW1ld2F6YjQ2cmhsNWhxOXM1emRwZWhqbyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/RoXJwqo9Y8gKoyqQn1/giphy.gif',
    traits: ['Gentle', 'Compassionate', 'Diplomatic'],
    description: 'Thoughtful and calm, you value harmony, creativity, and meaningful connections.',
    quotes: ['Kindness is a quiet superpower.', 'Peace of mind brings clear choices.', 'Gentle steps still cover great distance.']
  },
  Dragon: {
    chineseChar: '龙',
    imageUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExajJvMjEwbHVpcXZsbHIzeXBqeDIxaWNjenIzdDNhejRvOWprbzRxdiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/U1eYjTgjUrlN6/giphy.gif',
    traits: ['Charismatic', 'Ambitious', 'Fearless'],
    description: 'Natural leaders with strong drive and imagination, drawn to big ideas and action.',
    quotes: ['Dream big and back it up with action.', 'Your energy lights up the whole room.', 'Great things happen outside your comfort zone.']
  },
  Snake: {
    chineseChar: '蛇',
    imageUrl: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3MHY2Mm5obnc2aWdtamlwN3Rjbjdrd2lwcWozZHVpcW5uemxkdm11aSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/UVkk1JoQBRZCI9l8iy/giphy.gif',
    traits: ['Wise', 'Intuitive', 'Composed'],
    description: 'Reflective and perceptive, you trust your intuition and think carefully before acting.',
    quotes: ['Listen closely—your intuition knows.', 'Calm thinking beats rushed action.', 'Wisdom grows when you pause to reflect.']
  },
  Horse: {
    chineseChar: '马',
    imageUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZXJmNWRuMzE2NW5jY29wMHd1OTB3YmR1b2JyM3FmdDZ4dDR4MGV5NCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/ydeaKs1i6P8pa/giphy.gif',
    traits: ['Energetic', 'Independent', 'Warm-hearted'],
    description: 'Free-spirited and enthusiastic, you thrive on movement, freedom, and new experiences.',
    quotes: ['Keep moving forward with an open heart.', 'Freedom fuels your best ideas.', 'Your enthusiasm is contagious today.']
  },
  Goat: {
    chineseChar: '羊',
    imageUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOXpvMHA3ZnRqdnRoYWYwYTl5NDZidHpyc2VrZjVuanpxZnFmczkzMSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/W5yoI22RSi3tGVFlgw/giphy.gif',
    traits: ['Creative', 'Kind', 'Gentle'],
    description: 'Empathetic and artistic, you bring warmth, care, and imagination to everything you do.',
    quotes: ['Creativity makes ordinary days special.', 'Warmth you give always finds its way back.', 'Trust your gentle sense of beauty.']
  },
  Monkey: {
    chineseChar: '猴',
    imageUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcmlndmN3aWhscXAzMzJjcDczZHRhdDBscGpvNzJkazVoa3hxcnQ2byZlcD12MV9naWZzX3NlYXJjaCZjdD1n/faNZv0C1kn8TV5dYpS/giphy.gif',
    traits: ['Curious', 'Playful', 'Inventive'],
    description: 'Sharp-minded and inventive, you love solving puzzles with humor and originality.',
    quotes: ['A playful mind solves the toughest puzzles.', 'Laughter is your shortcut through stress.', 'Stay clever and keep experimenting.']
  },
  Rooster: {
    chineseChar: '鸡',
    imageUrl: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3MmI4NWh4cmtmeDQxZzk4bjZwZGc1Znl2dnA5enpyenE1Y2ZzOWV0MSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/TDMOuEpQcLbAk/giphy.gif',
    traits: ['Observant', 'Honest', 'Hardworking'],
    description: 'Organized and outspoken, you take pride in precision, reliability, and clear goals.',
    quotes: ['Sharp focus turns plans into reality.', 'Honesty and effort never go out of style.', 'Show up prepared and shine.']
  },
  Dog: {
    chineseChar: '狗',
    imageUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbWx2aTUydG1ldGI0emJkMGg2Y2xuaXVxZXMzcnRrMjZwdGFxaDV4OSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/sWBzg2D15WwQjHcxbt/giphy.gif',
    traits: ['Loyal', 'Honest', 'Protective'],
    description: 'Faithful and principled, you stand up for what is fair and care deeply for your circle.',
    quotes: ['Loyalty builds the strongest bonds.', 'Do what is right, even when it is quiet.', 'Your care makes people feel safe.']
  },
  Pig: {
    chineseChar: '猪',
    imageUrl: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3YXY3dDk1cW5tcWFtbmE0d210bmh5anI3bWxpd3ExaDc5d2gxancwaSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/l0HlMZrXA2H7aqpwI/giphy.gif',
    traits: ['Generous', 'Sincere', 'Easygoing'],
    description: 'Warm and optimistic, you appreciate life’s joys and treat others with genuine kindness.',
    quotes: ['Joy grows when you share it.', 'A generous heart attracts good fortune.', 'Enjoy the simple moments today.']
  },
};

const ELEMENT_CHARS: Record<string, string> = {
  Metal: '金',
  Water: '水',
  Wood: '木',
  Fire: '火',
  Earth: '土',
};

@Service()
export class Horoscope {
  calculateHoroscope(birthDate: string, name?: string): HoroscopeModel {
    const birthYear = Number(birthDate.split('-')[0]);
    const zodiacYear = this.getZodiacYear(birthDate);
    const force = zodiacYear % 2 === 0 ? 'Yang' : 'Yin';
    const forceChar = force === 'Yang' ? '阳' : '阴';
    const age = this.getAge(birthDate);
    const signIndex = ((zodiacYear % 12) + 12) % 12;
    const sign = SIGNS[signIndex];
    const element = this.getElement(zodiacYear);
    const details = SIGN_DETAILS[sign];
    const quote = details.quotes[Math.floor(Math.random() * details.quotes.length)];

    return {
      name,
      birthYear,
      zodiacYear,
      force,
      forceChar,
      age,
      ageChar: this.toChineseNumber(age),
      sign,
      chineseChar: details.chineseChar,
      imageUrl: details.imageUrl,
      element,
      elementChar: ELEMENT_CHARS[element] ?? '',
      traits: details.traits,
      description: details.description,
      quote,
    };
  }

  private getAge(birthDate: string): number {
    const [year, month, day] = birthDate.split('-').map(Number);
    const today = new Date();
    let age = today.getFullYear() - year;
    const currentMonth = today.getMonth() + 1; // Months are 0-indexed
    if (currentMonth < month || (currentMonth === month && today.getDate() < day)) {
      age--;
    }
    return Math.max(age, 0); // Ensure age is not negative
  }

  private toChineseNumber(num: number): string {
    const digits = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

    if (num < 10) return digits[num];

    if (num < 100) {
      const tens = Math.floor(num / 10);
      const ones = num % 10;
      const tensPart = tens === 1 ? '十' : `${digits[tens]}十`;
      const onesPart = ones === 0 ? '' : digits[ones];
      return `${tensPart}${onesPart}`;
    }

    const hundreds = Math.floor(num / 100);
    const rest = num % 100;
    if (rest === 0) return `${digits[hundreds]}百`;
    if (rest < 10) return `${digits[hundreds]}百零${digits[rest]}`;
    const tens = Math.floor(rest / 10);
    const ones = rest % 10;
    return `${digits[hundreds]}百${digits[tens]}十${ones === 0 ? '' : digits[ones]}`;
  }

  private getZodiacYear(birthDate: string): number {
    const [year, month, day] = birthDate.split('-').map(Number);

    // Fast path outside the Jan 21 - Feb 20 window
    if (month === 1 && day < 21) return year - 1;
    if (month > 2 || (month === 2 && day > 20)) return year;

    // Exact Chinese New Year check for dates between Jan 21 and Feb 20
    const parts = new Intl.DateTimeFormat('en-US-u-ca-chinese', {
      year: 'numeric',
    }).formatToParts(new Date(`${birthDate}T12:00:00`));

    const relatedYear = parts.find((p) => (p.type as string) === 'relatedYear')?.value;
    return relatedYear ? Number(relatedYear) : year;
  }

  private getElement(year: number): string {
    const lastDigit = ((year % 10) + 10) % 10;

    switch (lastDigit) {
      case 0:
      case 1:
        return 'Metal';
      case 2:
      case 3:
        return 'Water';
      case 4:
      case 5:
        return 'Wood';
      case 6:
      case 7:
        return 'Fire';
      case 8:
      case 9:
        return 'Earth';
      default:
        return '';
    }
  }
}