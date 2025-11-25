import { Injectable } from '@angular/core';
import { 
  Firestore, 
  collection, 
  collectionData, 
  doc, 
  docData, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  QueryConstraint,
  getDocs,
  Timestamp
} from '@angular/fire/firestore';
import { Observable, from, map, catchError, of } from 'rxjs';
import { Reservation, ReservationStatus } from '../models';

/**
 * ReservationService
 * Handles all Firestore operations for table reservations
 * 
 * @responsive
 * - Mobile: Single-column form, native date/time pickers
 * - Tablet: Two-column layout
 * - Desktop: Full form with table selection map
 */
@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private readonly collectionName = 'reservations';

  constructor(private firestore: Firestore) {}

  /**
   * Get all reservations (admin)
   * @responsive Admin dashboard view
   */
  getAllReservations(limitCount?: number): Observable<Reservation[]> {
    const reservationsCollection = collection(this.firestore, this.collectionName);
    const constraints: QueryConstraint[] = [
      orderBy('date', 'desc'),
      orderBy('time', 'desc')
    ];
    
    if (limitCount) {
      constraints.push(limit(limitCount));
    }

    const q = query(reservationsCollection, ...constraints);
    
    return collectionData(q, { idField: 'id' }) as Observable<Reservation[]>;
  }

  /**
   * Get reservations by user
   * @responsive User's reservation history page
   */
  getReservationsByUser(userId: string): Observable<Reservation[]> {
    const reservationsCollection = collection(this.firestore, this.collectionName);
    const q = query(
      reservationsCollection,
      where('userId', '==', userId),
      orderBy('date', 'desc')
    );
    
    return collectionData(q, { idField: 'id' }) as Observable<Reservation[]>;
  }

  /**
   * Get upcoming reservations for user
   * @responsive Show in user dashboard
   */
  getUpcomingReservations(userId: string): Observable<Reservation[]> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const reservationsCollection = collection(this.firestore, this.collectionName);
    const q = query(
      reservationsCollection,
      where('userId', '==', userId),
      where('date', '>=', today),
      where('status', 'in', ['pending', 'confirmed']),
      orderBy('date', 'asc')
    );
    
    return collectionData(q, { idField: 'id' }) as Observable<Reservation[]>;
  }

  /**
   * Get reservations by date (admin)
   * @responsive Calendar view on desktop, list on mobile
   */
  getReservationsByDate(date: Date): Observable<Reservation[]> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    const reservationsCollection = collection(this.firestore, this.collectionName);
    const q = query(
      reservationsCollection,
      where('date', '>=', startOfDay),
      where('date', '<=', endOfDay),
      orderBy('date'),
      orderBy('time', 'asc')
    );
    
    return collectionData(q, { idField: 'id' }) as Observable<Reservation[]>;
  }

  /**
   * Get reservations by status
   * @responsive Admin filtering
   */
  getReservationsByStatus(status: ReservationStatus): Observable<Reservation[]> {
    const reservationsCollection = collection(this.firestore, this.collectionName);
    const q = query(
      reservationsCollection,
      where('status', '==', status),
      orderBy('date', 'desc')
    );
    
    return collectionData(q, { idField: 'id' }) as Observable<Reservation[]>;
  }

  /**
   * Get single reservation by ID
   * @responsive Detail view on all screen sizes
   */
  getReservationById(id: string): Observable<Reservation | null> {
    const reservationDoc = doc(this.firestore, `${this.collectionName}/${id}`);
    return docData(reservationDoc, { idField: 'id' }).pipe(
      map(data => data as Reservation),
      catchError(() => of(null))
    ) as Observable<Reservation | null>;
  }

  /**
   * Get reservation by confirmation code
   * @responsive Used for quick lookup
   */
  getReservationByConfirmationCode(code: string): Observable<Reservation | null> {
    const reservationsCollection = collection(this.firestore, this.collectionName);
    const q = query(
      reservationsCollection,
      where('confirmationCode', '==', code),
      limit(1)
    );
    
    return from(getDocs(q)).pipe(
      map(snapshot => {
        if (snapshot.empty) return null;
        const doc = snapshot.docs[0];
        return { id: doc.id, ...doc.data() } as Reservation;
      }),
      catchError(() => of(null))
    );
  }

  /**
   * Create new reservation
   * @responsive Booking form adapts to screen size
   */
  createReservation(reservation: Omit<Reservation, 'id' | 'createdAt' | 'confirmationCode'>): Observable<string> {
    const reservationsCollection = collection(this.firestore, this.collectionName);
    const confirmationCode = this.generateConfirmationCode();
    
    const reservationToCreate = {
      ...reservation,
      confirmationCode,
      status: 'pending' as ReservationStatus,
      createdAt: new Date(),
      updatedAt: new Date(),
      reminderSent: false
    };
    
    return from(addDoc(reservationsCollection, reservationToCreate)).pipe(
      map(docRef => docRef.id),
      catchError(error => {
        console.error('Error creating reservation:', error);
        throw error;
      })
    );
  }

  /**
   * Update existing reservation
   * @responsive Edit form adapts to screen size
   */
  updateReservation(id: string, updates: Partial<Reservation>): Observable<void> {
    const reservationDoc = doc(this.firestore, `${this.collectionName}/${id}`);
    const updateData = {
      ...updates,
      updatedAt: new Date()
    };
    
    return from(updateDoc(reservationDoc, updateData)).pipe(
      catchError(error => {
        console.error('Error updating reservation:', error);
        throw error;
      })
    );
  }

  /**
   * Cancel reservation
   * @responsive Confirmation dialog on all sizes
   */
  cancelReservation(id: string, reason?: string): Observable<void> {
    return this.updateReservation(id, { 
      status: 'cancelled',
      cancellationReason: reason 
    });
  }

  /**
   * Confirm reservation (admin)
   * @responsive Admin action
   */
  confirmReservation(id: string): Observable<void> {
    return this.updateReservation(id, { status: 'confirmed' });
  }

  /**
   * Complete reservation (admin)
   * @responsive Admin marks as completed after service
   */
  completeReservation(id: string): Observable<void> {
    return this.updateReservation(id, { status: 'completed' });
  }

  /**
   * Mark as no-show (admin)
   * @responsive Admin action
   */
  markAsNoShow(id: string): Observable<void> {
    return this.updateReservation(id, { status: 'no-show' });
  }

  /**
   * Check availability for date/time
   * @responsive Shows available slots in booking form
   */
  checkAvailability(date: Date, time: string, maxPerSlot: number = 10): Observable<boolean> {
    return this.getReservationsByDate(date).pipe(
      map(reservations => {
        const countAtTime = reservations.filter(r => 
          r.time === time && 
          (r.status === 'pending' || r.status === 'confirmed')
        ).length;
        
        return countAtTime < maxPerSlot;
      }),
      catchError(() => of(true))
    );
  }

  /**
   * Get available time slots for a date
   * @responsive Shows in time picker
   */
  getAvailableTimeSlots(date: Date, allSlots: string[], maxPerSlot: number = 10): Observable<string[]> {
    return this.getReservationsByDate(date).pipe(
      map(reservations => {
        return allSlots.filter(slot => {
          const countAtTime = reservations.filter(r => 
            r.time === slot && 
            (r.status === 'pending' || r.status === 'confirmed')
          ).length;
          
          return countAtTime < maxPerSlot;
        });
      }),
      catchError(() => of(allSlots))
    );
  }

  /**
   * Get reservation statistics (admin dashboard)
   * @responsive Show in dashboard cards/charts
   */
  getReservationStats(startDate: Date, endDate: Date): Observable<{
    total: number;
    confirmed: number;
    pending: number;
    cancelled: number;
    completed: number;
    noShows: number;
  }> {
    const reservationsCollection = collection(this.firestore, this.collectionName);
    const q = query(
      reservationsCollection,
      where('date', '>=', startDate),
      where('date', '<=', endDate)
    );
    
    return from(getDocs(q)).pipe(
      map(snapshot => {
        const stats = {
          total: 0,
          confirmed: 0,
          pending: 0,
          cancelled: 0,
          completed: 0,
          noShows: 0
        };
        
        snapshot.forEach(doc => {
          const reservation = doc.data() as Reservation;
          stats.total++;
          
          switch (reservation.status) {
            case 'confirmed':
              stats.confirmed++;
              break;
            case 'pending':
              stats.pending++;
              break;
            case 'cancelled':
              stats.cancelled++;
              break;
            case 'completed':
              stats.completed++;
              break;
            case 'no-show':
              stats.noShows++;
              break;
          }
        });
        
        return stats;
      }),
      catchError(() => of({
        total: 0,
        confirmed: 0,
        pending: 0,
        cancelled: 0,
        completed: 0,
        noShows: 0
      }))
    );
  }

  /**
   * Send reminder email (called by scheduled function)
   * @responsive Background process
   */
  markReminderSent(id: string): Observable<void> {
    return this.updateReservation(id, { reminderSent: true });
  }

  /**
   * Generate unique confirmation code
   * @private
   */
  private generateConfirmationCode(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  /**
   * Delete reservation (admin)
   * @responsive Admin action with confirmation
   */
  deleteReservation(id: string): Observable<void> {
    const reservationDoc = doc(this.firestore, `${this.collectionName}/${id}`);
    
    return from(deleteDoc(reservationDoc)).pipe(
      catchError(error => {
        console.error('Error deleting reservation:', error);
        throw error;
      })
    );
  }

  /**
   * Get today's reservations (admin dashboard)
   * @responsive Dashboard widget
   */
  getTodaysReservations(): Observable<Reservation[]> {
    return this.getReservationsByDate(new Date());
  }

  /**
   * Search reservations by name, email, or phone
   * @responsive Admin search function
   */
  searchReservations(searchTerm: string): Observable<Reservation[]> {
    // Firestore doesn't support full-text search
    // This implementation filters client-side
    return this.getAllReservations().pipe(
      map(reservations => reservations.filter(r =>
        r.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.userPhone.includes(searchTerm)
      ))
    );
  }
}
