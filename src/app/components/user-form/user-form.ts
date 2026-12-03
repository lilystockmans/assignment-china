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
        <form (ngSubmit)="onSubmit()" novalidate>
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
              [class.is-invalid]="submitted() && !birthDate()"
              name="birthDate"
              [(ngModel)]="birthDate"
              required
            />
            @if (submitted() && !birthDate()) {
              <small class="text-danger d-block mt-1">Please enter your birth date.</small>
            }
          </div>

          <div class="form-group mb-4">
            <label class="wx-form-label" for="wx-location">Location</label>
            <input
              id="wx-location"
              type="text"
              class="form-control wx-input"
              [class.is-invalid]="submitted() && !location().trim()"
              name="location"
              [(ngModel)]="location"
              placeholder="e.g. Brussels, Beijing"
              required
            />
            @if (submitted() && !location().trim()) {
              <small class="text-danger d-block mt-1">Please enter a location.</small>
            }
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
  submitted = signal(false);

  formSubmit = output<UserFormData>();

  onSubmit() {
    this.submitted.set(true);
    if (!this.birthDate() || !this.location().trim()) return;
    this.formSubmit.emit({
      name: this.name(),
      birthDate: this.birthDate(),
      location: this.location().trim(),
    });
  }
}
