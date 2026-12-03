import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserFormData } from '../../models/horoscope';

@Component({
  imports: [FormsModule],
  selector: 'app-user-form',
  styleUrl: './user-form.css',
  template: `
    <form (ngSubmit)="onSubmit()">
      <p>Naam</p>
      <input type="text" name="name" [(ngModel)]="name" />

      <p>Birth date</p>
      <input type="date" name="birthDate" [(ngModel)]="birthDate" required />

      <p>Location</p>
      <input type="text" name="location" [(ngModel)]="location" />

      <div class="mt-3">
        <button type="submit" class="btn btn-primary">Calculate</button>
      </div>
    </form>
  `,
})
export class UserForm {
  name = signal('');
  birthDate = signal('');
  location = signal('');

  formSubmit = output<UserFormData>();

  onSubmit() {
    if (!this.birthDate()) return;
    this.formSubmit.emit({
      name: this.name(),
      birthDate: this.birthDate(),
      location: this.location(),
    });
  }
}