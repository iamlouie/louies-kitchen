// ============================================
// MODEL EXPORTS
// Central export point for all data models
// ============================================

export * from './menu-item.model';
export * from './review.model';
export * from './reservation.model';
export * from './restaurant-settings.model';
export * from './user.model';

/**
 * Common Type Aliases
 */

/** Reservation status options */
export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no-show';

/** User role options */
export type UserRole = 'customer' | 'admin';

/** Menu categories */
export type MenuCategory = 
  | 'Appetizers' 
  | 'Salads' 
  | 'Soups' 
  | 'Main Course' 
  | 'Seafood'
  | 'Pasta'
  | 'Pizza'
  | 'Burgers'
  | 'Desserts' 
  | 'Beverages'
  | 'Specials';

/** Dietary tags */
export type DietaryTag = 
  | 'Vegetarian' 
  | 'Vegan' 
  | 'Gluten-Free' 
  | 'Dairy-Free'
  | 'Nut-Free'
  | 'Keto'
  | 'Low-Carb'
  | 'Spicy'
  | 'Organic'
  | 'Halal'
  | 'Kosher';

/** Table preferences */
export type TablePreference = 'indoor' | 'outdoor' | 'window' | 'private' | 'bar';

/** Special occasions */
export type Occasion = 'birthday' | 'anniversary' | 'business' | 'date' | 'family' | 'other';

/** Sort options for menu items */
export type MenuSortOption = 'name' | 'price' | 'popular' | 'newest';

/**
 * Utility Types
 */

/** Partial update type for Firestore updates */
export type PartialUpdate<T> = Partial<T> & { id: string };

/** Omit Firebase metadata for creation */
export type CreateData<T> = Omit<T, 'id' | 'createdAt' | 'updatedAt'>;
