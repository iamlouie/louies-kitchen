/**
 * User Interface
 * Represents a registered user (customer or admin)
 * 
 * @responsive
 * Mobile: Compact profile card in header, hamburger menu for navigation
 * Tablet: Profile dropdown in header with quick actions
 * Desktop: Full profile dropdown with avatar, name, email, settings link
 */
export interface User {
  /** Unique identifier (Firebase Auth UID) */
  id?: string;
  
  /**
   * User's email address
   * @responsive
   * Mobile: Hidden in header, shown in profile page
   * Desktop: Show in profile dropdown
   */
  email: string;
  
  /**
   * User's display name
   * @responsive
   * Mobile: Show "Hi, [FirstName]" (truncate if >10 chars)
   * Desktop: Show full name
   */
  displayName: string;
  
  /**
   * Profile photo URL
   * @responsive
   * Mobile: 32x32px avatar in header
   * Tablet: 40x40px avatar
   * Desktop: 48x48px avatar in dropdown
   */
  photoURL?: string;
  
  /**
   * User role for authorization
   * @responsive Hidden from UI, used for route guards
   */
  role: 'customer' | 'admin';
  
  /**
   * User's phone number (optional)
   * @responsive Show in profile, pre-fill reservation form
   */
  phoneNumber?: string;
  
  /**
   * Favorite menu items
   * @responsive
   * Mobile: Show in separate "Favorites" page
   * Desktop: Show in profile sidebar
   */
  favorites?: string[]; // Array of menu item IDs
  
  /**
   * User preferences
   * @responsive Used to customize experience
   */
  preferences?: {
    /** Dietary restrictions */
    dietaryRestrictions?: string[];
    
    /** Email notifications enabled */
    emailNotifications?: boolean;
    
    /** SMS notifications enabled */
    smsNotifications?: boolean;
    
    /** Preferred language */
    language?: string;
  };
  
  /**
   * Address for delivery (future feature)
   * @responsive
   * Mobile: Single-column form
   * Desktop: Two-column form
   */
  address?: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  
  /** Total number of reservations made */
  reservationCount?: number;
  
  /** Total number of reviews posted */
  reviewCount?: number;
  
  /** Whether email is verified */
  emailVerified?: boolean;
  
  /** Account creation date */
  createdAt: Date;
  
  /** Last login timestamp */
  lastLoginAt?: Date;
}
