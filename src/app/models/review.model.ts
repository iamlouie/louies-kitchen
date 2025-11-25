/**
 * Review Interface
 * Represents a customer review for a menu item
 * 
 * @responsive
 * Mobile: Compact card with star rating, truncated comment (3 lines), user name
 * Tablet: Show star rating, full comment, user name, date
 * Desktop: Full layout with avatar, user name, date, helpful button, admin actions
 */
export interface Review {
  /** Unique identifier (Firestore document ID) */
  id?: string;
  
  /**
   * Reference to the menu item being reviewed
   * @responsive Hidden from UI, used for queries
   */
  menuItemId: string;
  
  /**
   * User ID (Firebase Auth UID)
   * @responsive Hidden from UI, used for authorization
   */
  userId: string;
  
  /**
   * Display name of the reviewer
   * @responsive Always visible on all screen sizes
   */
  userName: string;
  
  /**
   * User's profile photo URL (optional)
   * @responsive
   * Mobile: 32x32px avatar
   * Tablet: 40x40px avatar
   * Desktop: 48x48px avatar
   */
  userPhotoUrl?: string;
  
  /**
   * Star rating (1-5)
   * @responsive Always prominently displayed on all sizes
   */
  rating: number;
  
  /**
   * Written review text
   * @responsive
   * Mobile: Truncate to 3 lines, "Read more" expands
   * Tablet: Show full text up to 5 lines
   * Desktop: Show full text, no truncation
   */
  comment: string;
  
  /**
   * Images uploaded with the review
   * @responsive
   * Mobile: Show first 2 images, thumbnail 60x60px
   * Tablet: Show first 4 images, thumbnail 80x80px
   * Desktop: Show all images in grid, thumbnail 100x100px
   */
  images?: string[];
  
  /**
   * Number of users who found this review helpful
   * @responsive
   * Mobile: Hidden, shown on detail/expanded view
   * Tablet+: Show as "X people found this helpful"
   */
  helpfulCount?: number;
  
  /**
   * Whether current user marked this as helpful
   * @responsive Used for button state on all sizes
   */
  isHelpful?: boolean;
  
  /**
   * Admin response to the review (optional)
   * @responsive
   * Mobile: Show below review, indented
   * Desktop: Show in distinct styled box
   */
  adminResponse?: {
    message: string;
    respondedAt: Date;
    respondedBy: string;
  };
  
  /**
   * Verification status (e.g., "Verified Purchase")
   * @responsive
   * Mobile: Small badge icon only
   * Tablet+: Badge with text
   */
  isVerified?: boolean;
  
  /** Timestamp when review was posted */
  createdAt: Date;
  
  /**
   * Timestamp when review was last edited
   * @responsive
   * Mobile: Hidden
   * Desktop: Show "(edited)" text if differs from createdAt
   */
  updatedAt?: Date;
}
