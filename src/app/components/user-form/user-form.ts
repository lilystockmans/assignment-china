import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserFormData } from '../../models/horoscope';

@Component({
  imports: [FormsModule],
  selector: 'app-user-form',
  styleUrl: './user-form.css',
  template: `
    <p class="wx-section-label">Your Details</p>
    <div class="card wx-card">
      <div class="card-body p-3 p-sm-4">
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label class="wx-form-label" for="wx-name">Name</label>
            <input
              id="wx-name"
              type="text"
              class="form-control wx-input"
              name="name"
              [(ngModel)]="name"
              placeholder="Enter your name"
            />
          </div>

          <div class="form-group">
            <label class="wx-form-label" for="wx-birthdate">Birth date</label>
            <input
              id="wx-birthdate"
              type="date"
              class="form-control wx-input"
              name="birthDate"
              [(ngModel)]="birthDate"
              required
            />
          </div>

          <div class="form-group mb-4">
            <label class="wx-form-label" for="wx-location">Location</label>
            <input
              id="wx-location"
              type="text"
              class="form-control wx-input"
              name="location"
              [(ngModel)]="location"
              placeholder="e.g. Brussels, Beijing"
            />
          </div>

          <button type="submit" class="btn btn-primary btn-block wx-btn-primary">
            Calculate
          </button>
        </form>
      </div>
    </div>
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
