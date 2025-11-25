import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

/**
 * ReservationSuccessPage
 * Confirmation page after successful reservation
 * 
 * @responsive
 * - Mobile: Full-width card, stacked buttons (100% width)
 * - Desktop: Centered card max-width 600px, inline buttons
 */
@Component({
  selector: 'app-reservation-success',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './reservation-success.component.html',
  styleUrl: './reservation-success.component.scss'
})
export class ReservationSuccessComponent implements OnInit {
  reservationId: string | null = null;
  confirmationCode = 'CONF-' + Math.random().toString(36).substring(2, 10).toUpperCase();

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.reservationId = this.route.snapshot.queryParamMap.get('id');
  }
}
