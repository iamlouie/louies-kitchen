import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
// import { ReservationService } from '../../../services/reservation.service';
// import { SnackbarService } from '../../../services/snackbar.service';
// import { LoadingService } from '../../../services/loading.service';

/**
 * ReservationFormComponent
 * Reactive form for table reservations
 * 
 * @responsive
 * - Mobile: Full-width fields, stacked layout, 100% buttons
 * - Tablet: Some fields 2-column, moderate spacing
 * - Desktop: 2-column layout, inline date/time, fixed-width buttons
 */
@Component({
  selector: 'app-reservation-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './reservation-form.component.html',
  styleUrls: ['./reservation-form.component.scss']
})
export class ReservationFormComponent implements OnInit {
  reservationForm: FormGroup;
  partySizes = [1, 2, 3, 4, 5, 6, 7, 8];
  timeSlots: string[] = [];
  minDate = new Date();

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.reservationForm = this.fb.group({
      customerName: ['', [Validators.required, Validators.minLength(2)]],
      customerEmail: ['', [Validators.required, Validators.email]],
      customerPhone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      date: ['', Validators.required],
      time: ['', Validators.required],
      partySize: [2, [Validators.required, Validators.min(1)]],
      specialRequests: ['']
    });
  }

  ngOnInit(): void {
    this.generateTimeSlots();
    
    // Watch date changes to update available time slots
    this.reservationForm.get('date')?.valueChanges.subscribe(date => {
      if (date) {
        this.loadAvailableTimeSlots(date);
      }
    });
  }

  /**
   * Generate time slots for selection
   * @responsive Dropdown scales to mobile
   */
  generateTimeSlots(): void {
    const slots: string[] = [];
    for (let hour = 11; hour <= 21; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        slots.push(time);
      }
    }
    this.timeSlots = slots;
  }

  /**
   * Load available time slots for selected date
   */
  loadAvailableTimeSlots(date: Date): void {
    // TODO: Connect to Firebase - using static time slots for now
    // Time slots remain as generated in generateTimeSlots()
  }

  /**
   * Submit reservation form
   * @responsive Shows loading state, full-width button on mobile
   */
  async onSubmit(): Promise<void> {
    if (this.reservationForm.invalid) {
      Object.keys(this.reservationForm.controls).forEach(key => {
        this.reservationForm.get(key)?.markAsTouched();
      });
      alert('Please fill in all required fields correctly');
      return;
    }

    const formData = this.reservationForm.value;
    const reservationData = {
      userId: 'current-user-id', // TODO: Get from AuthService
      userName: formData.customerName,
      userEmail: formData.customerEmail,
      userPhone: formData.customerPhone,
      date: formData.date,
      time: formData.time,
      numberOfGuests: formData.partySize,
      specialRequests: formData.specialRequests || '',
      status: 'pending' as const
    };

    // TODO: Connect to Firebase - simulating reservation for now
    try {
      const confirmationCode = Math.random().toString(36).substring(2, 10).toUpperCase();
      alert(`Reservation created! Confirmation code: ${confirmationCode}`);
      this.router.navigate(['/reservation/success'], { 
        queryParams: { code: confirmationCode } 
      });
    } catch (error) {
      alert('Failed to create reservation. Please try again.');
      console.error('Reservation error:', error);
    }
  }

  /**
   * Reset form
   */
  onReset(): void {
    this.reservationForm.reset({
      partySize: 2
    });
  }

  /**
   * Get error message for form field
   */
  getErrorMessage(fieldName: string): string {
    const control = this.reservationForm.get(fieldName);
    if (!control) return '';

    if (control.hasError('required')) {
      return 'This field is required';
    }
    if (control.hasError('email')) {
      return 'Please enter a valid email';
    }
    if (control.hasError('pattern')) {
      return 'Please enter a valid 10-digit phone number';
    }
    if (control.hasError('minlength')) {
      return 'Name must be at least 2 characters';
    }
    return '';
  }
}
