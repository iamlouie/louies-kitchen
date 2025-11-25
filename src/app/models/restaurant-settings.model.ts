/**
 * RestaurantSettings Interface
 * Global restaurant configuration and settings
 * 
 * @responsive
 * Mobile: Admin only, single-column form with collapsible sections
 * Tablet: Two-column layout for settings groups
 * Desktop: Full dashboard with live preview
 */
export interface RestaurantSettings {
  /** Unique identifier (single document in Firestore) */
  id?: string;
  
  /**
   * Restaurant basic information
   * @responsive Always editable by admin
   */
  info: {
    /** Restaurant name */
    name: string;
    
    /**
     * Tagline or slogan
     * @responsive
     * Mobile: Show below name (1 line)
     * Desktop: Show below name with styling
     */
    tagline?: string;
    
    /**
     * Full description
     * @responsive
     * Mobile: Truncate to 3 lines on about section
     * Desktop: Show full text
     */
    description: string;
    
    /** Restaurant logo URL */
    logoUrl: string;
    
    /**
     * Cover/hero image URL
     * @responsive
     * Mobile: 375x200px
     * Tablet: 768x400px
     * Desktop: 1920x600px
     */
    coverImageUrl: string;
    
    /** Gallery images */
    galleryImages?: string[];
  };
  
  /**
   * Contact information
   * @responsive Always visible on contact page
   */
  contact: {
    /** Street address */
    address: string;
    
    /** City */
    city: string;
    
    /** State/Province */
    state: string;
    
    /** Postal/ZIP code */
    postalCode: string;
    
    /** Country */
    country: string;
    
    /**
     * Phone number
     * @responsive
     * Mobile: Tap to call button
     * Desktop: Display with icon
     */
    phone: string;
    
    /**
     * Email address
     * @responsive
     * Mobile: Tap to email button
     * Desktop: Display with icon
     */
    email: string;
    
    /**
     * Map coordinates for location
     * @responsive
     * Mobile: Show mini-map, tap for full screen
     * Desktop: Show embedded map
     */
    coordinates?: {
      latitude: number;
      longitude: number;
    };
  };
  
  /**
   * Operating hours
   * @responsive
   * Mobile: Collapsible accordion per day
   * Desktop: Table/grid view of all days
   */
  hours: {
    monday?: TimeSlot;
    tuesday?: TimeSlot;
    wednesday?: TimeSlot;
    thursday?: TimeSlot;
    friday?: TimeSlot;
    saturday?: TimeSlot;
    sunday?: TimeSlot;
    /** Special holiday hours */
    holidays?: {
      date: Date;
      hours: TimeSlot | null; // null = closed
      description: string;
    }[];
  };
  
  /**
   * Reservation settings
   * @responsive Admin-only configuration
   */
  reservationSettings: {
    /** Whether reservations are currently enabled */
    enabled: boolean;
    
    /** Minimum guests per reservation */
    minGuests: number;
    
    /** Maximum guests per reservation */
    maxGuests: number;
    
    /** How many days in advance can reserve */
    advanceBookingDays: number;
    
    /** Minimum hours before reservation (e.g., 2 hours notice) */
    minimumNoticeHours: number;
    
    /** Default reservation duration in minutes */
    defaultDuration: number;
    
    /** Available time slots */
    timeSlots: string[]; // e.g., ["11:00", "11:30", "12:00", ...]
    
    /** Maximum simultaneous reservations per slot */
    maxReservationsPerSlot: number;
    
    /** Require phone number */
    requirePhone: boolean;
    
    /** Send confirmation email */
    sendConfirmationEmail: boolean;
    
    /** Send reminder before reservation */
    sendReminder: boolean;
    reminderHoursBefore?: number;
  };
  
  /**
   * Menu settings
   * @responsive Configuration for menu display
   */
  menuSettings: {
    /** Available menu categories */
    categories: string[];
    
    /** Default sort order */
    defaultSort: 'name' | 'price' | 'popular' | 'newest';
    
    /** Show out-of-stock items */
    showUnavailable: boolean;
    
    /**
     * Items per page
     * @responsive
     * Mobile: 6 items
     * Tablet: 9 items
     * Desktop: 12 items
     */
    itemsPerPage: {
      mobile: number;
      tablet: number;
      desktop: number;
    };
    
    /** Allow reviews */
    allowReviews: boolean;
    
    /** Require login to review */
    requireLoginForReview: boolean;
  };
  
  /**
   * Social media links
   * @responsive
   * Mobile: Icon-only buttons in footer
   * Desktop: Icons with text labels
   */
  socialMedia?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
    tiktok?: string;
  };
  
  /**
   * Notification settings
   * @responsive Admin-only
   */
  notifications?: {
    /** Email for new reservations */
    notifyOnReservation: boolean;
    
    /** Email for new reviews */
    notifyOnReview: boolean;
    
    /** Admin email addresses */
    adminEmails: string[];
  };
  
  /**
   * Theme customization
   * @responsive Admin-only, affects entire site
   */
  theme?: {
    /** Primary color (hex) */
    primaryColor: string;
    
    /** Accent color (hex) */
    accentColor: string;
    
    /** Dark mode enabled */
    darkModeEnabled: boolean;
  };
  
  /**
   * SEO settings
   * @responsive Admin-only
   */
  seo?: {
    /** Meta title */
    title: string;
    
    /** Meta description */
    description: string;
    
    /** Keywords */
    keywords: string[];
    
    /** Open Graph image */
    ogImage?: string;
  };
  
  /** Whether restaurant is currently accepting orders/reservations */
  isActive: boolean;
  
  /**
   * Maintenance mode
   * @responsive Shows banner on all screen sizes
   */
  maintenanceMode?: {
    enabled: boolean;
    message: string;
  };
  
  /** Last updated timestamp */
  updatedAt: Date;
  
  /** Updated by user ID */
  updatedBy: string;
}

/**
 * Time slot interface
 * Represents opening and closing times
 */
export interface TimeSlot {
  /** Opening time (24-hour format, e.g., "11:00") */
  open: string;
  
  /** Closing time (24-hour format, e.g., "22:00") */
  close: string;
  
  /** Whether location is closed this day */
  isClosed?: boolean;
}
