/**
 * Reservation Interface
 * Represents a table reservation at the restaurant
 * 
 * @responsive
 * Mobile: Single column form, stacked date/time pickers, compact status badges
 * Tablet: Two-column form layout, side-by-side date/time
 * Desktop: Full form with inline validation, table selection map
 */
export interface Reservation {
  /** Unique identifier (Firestore document ID) */
  id?: string;
  
  /**
   * User ID (Firebase Auth UID)
   * @responsive Hidden from UI, used for user's reservation list
   */
  userId: string;
  
  /**
   * Guest's full name
   * @responsive
   * Mobile: Single input field, full width
   * Desktop: First name + Last name separate fields
   */
  userName: string;
  
  /**
   * Contact email
   * @responsive Always visible, full width on mobile
   */
  userEmail: string;
  
  /**
   * Contact phone number
   * @responsive
   * Mobile: Use tel input with country code picker
   * Desktop: Formatted input with validation
   */
  userPhone: string;
  
  /**
   * Reservation date
   * @responsive
   * Mobile: Native date picker (iOS/Android)
   * Desktop: Custom calendar widget with available dates highlighted
   */
  date: Date;
  
  /**
   * Reservation time slot
   * @responsive
   * Mobile: Scrollable time chips (e.g., "6:00 PM", "6:30 PM")
   * Desktop: Dropdown with available slots
   */
  time: string;
  
  /**
   * Number of guests (party size)
   * @responsive
   * Mobile: Number stepper (+ / - buttons)
   * Desktop: Dropdown (1-20) or stepper
   */
  numberOfGuests: number;
  
  /**
   * Table preference (optional)
   * @responsive
   * Mobile: Dropdown or radio buttons
   * Desktop: Visual table map selection
   */
  tablePreference?: 'indoor' | 'outdoor' | 'window' | 'private' | 'bar';
  
  /**
   * Special requests or dietary requirements
   * @responsive
   * Mobile: Collapsible section with textarea (3 rows)
   * Desktop: Visible textarea (5 rows) with character count
   */
  specialRequests?: string;
  
  /**
   * Occasion type (optional)
   * @responsive
   * Mobile: Chips/badges selection
   * Desktop: Dropdown with icons
   */
  occasion?: 'birthday' | 'anniversary' | 'business' | 'date' | 'family' | 'other';
  
  /**
   * Status of the reservation
   * @responsive
   * Mobile: Colored badge with icon only
   * Tablet+: Badge with icon + text
   * Admin: Dropdown to change status
   */
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no-show';
  
  /**
   * Confirmation code sent to user
   * @responsive
   * Mobile: Large, tap-to-copy text
   * Desktop: Copyable text with QR code
   */
  confirmationCode?: string;
  
  /**
   * Estimated duration in minutes
   * @responsive
   * Mobile: Hidden
   * Desktop: Show on confirmation page
   */
  duration?: number;
  
  /**
   * Admin notes (internal use)
   * @responsive Only visible to admin users
   */
  adminNotes?: string;
  
  /**
   * Reminder sent status
   * @responsive Hidden from customer UI
   */
  reminderSent?: boolean;
  
  /**
   * Cancellation reason (if cancelled)
   * @responsive
   * Mobile: Show in modal
   * Desktop: Show inline in details
   */
  cancellationReason?: string;
  
  /** Timestamp when reservation was created */
  createdAt: Date;
  
  /**
   * Timestamp when reservation was last modified
   * @responsive
   * Mobile: Show as "Modified" badge
   * Desktop: Show full date/time
   */
  updatedAt?: Date;
}
