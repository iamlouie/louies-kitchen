import { Component } from '@angular/core';
import { ReservationFormComponent } from '../../reservation/reservation-form/reservation-form.component';

/**
 * ReservationPage
 * Table reservation booking page
 * 
 * @responsive
 * - Mobile: Full-width, 16px padding
 * - Desktop: Centered card, max-width 800px, 24px padding
 */
@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [ReservationFormComponent],
  templateUrl: './reservation.component.html',
  styleUrl: './reservation.component.scss'
})
export class ReservationComponent {

}
