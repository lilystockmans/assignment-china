import { Component, input, signal } from '@angular/core';
import { Horoscope } from '../../models/horoscope';

@Component({
  imports: [],
  selector: 'app-horoscope-result',
  styleUrl: './horoscope-result.css',
  templateUrl: './horoscope-result.html',
})
export class HoroscopeResult {
  result = input<Horoscope | null>(null);
  shareUrl = input<string>('');
  copied = signal(false);

  private getShareText(): string {
    const h = this.result();
    if (!h) return '';
    return `My Chinese Zodiac is ${h.sign} ${h.chineseChar} (${h.element} ${h.elementChar} · ${h.force} ${h.forceChar})!`;
  }

  async copyLink() {
    if (!this.shareUrl()) return;
    await navigator.clipboard.writeText(this.shareUrl());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }

  get whatsappUrl(): string {
    return `https://wa.me/?text=${encodeURIComponent(`${this.getShareText()} ${this.shareUrl()}`)}`;
  }

  get xUrl(): string {
    return `https://twitter.com/intent/tweet?text=${encodeURIComponent(this.getShareText())}&url=${encodeURIComponent(this.shareUrl())}`;
  }

  // Optional: native mobile share sheet (works great on phones)
  async nativeShare() {
    if (navigator.share) {
      await navigator.share({
        title: 'Chinese Horoscope',
        text: this.getShareText(),
        url: this.shareUrl(),
      });
    } else {
      await this.copyLink();
    }
  }
}
