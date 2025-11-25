/**
 * MenuItem Interface
 * Represents a food/beverage item on the restaurant menu
 * 
 * @responsive
 * Mobile: Display name, price, truncated description (2 lines), compact image
 * Tablet: Display name, price, description (3 lines), medium image, category badge
 * Desktop: Display full description, large image, ratings, detailed info
 */
export interface MenuItem {
  /** Unique identifier (Firestore document ID) */
  id?: string;
  
  /**
   * Item name
   * @responsive Always visible on all screen sizes
   */
  name: string;
  
  /**
   * Full description of the item
   * @responsive 
   * Mobile: Truncate to 2 lines with ellipsis
   * Tablet: Truncate to 3 lines
   * Desktop: Show full description
   */
  description: string;
  
  /**
   * Price in local currency
   * @responsive Always prominently displayed on all screen sizes
   */
  price: number;
  
  /**
   * Category (e.g., "Appetizers", "Main Course", "Desserts", "Beverages")
   * @responsive
   * Mobile: Hidden in list view, shown on detail page
   * Tablet+: Show as badge/chip
   */
  category: string;
  
  /**
   * Firebase Storage URL for item image
   * @responsive
   * Mobile: 80x80px thumbnail in list, full width on detail
   * Tablet: 120x120px thumbnail
   * Desktop: 200x150px in list, larger on detail page
   */
  imageUrl: string;
  
  /**
   * Whether item is currently available
   * @responsive Shown as badge on all sizes
   */
  isAvailable: boolean;
  
  /**
   * Average rating (0-5)
   * @responsive
   * Mobile: Show stars only (compact)
   * Tablet+: Show stars + numeric value
   */
  ratings?: number;
  
  /**
   * Total number of reviews
   * @responsive
   * Mobile: Hidden in list, shown on detail page
   * Tablet+: Show next to rating
   */
  reviewCount?: number;
  
  /**
   * Preparation time in minutes (optional)
   * @responsive
   * Mobile: Hidden
   * Desktop: Show as icon + text
   */
  prepTime?: number;
  
  /**
   * Dietary tags (e.g., "Vegetarian", "Gluten-Free", "Spicy")
   * @responsive
   * Mobile: Show max 2 tags
   * Tablet+: Show all tags
   */
  dietaryTags?: string[];
  
  /**
   * Ingredients list
   * @responsive
   * Mobile: Hidden in list, expandable on detail
   * Desktop: Show on hover/detail page
   */
  ingredients?: string[];
  
  /**
   * Nutritional information
   * @responsive Only shown on detail page (all sizes)
   */
  nutritionalInfo?: {
    calories?: number;
    protein?: number;
    carbs?: number;
    fat?: number;
  };
  
  /**
   * Special offers or discounts
   * @responsive Show as prominent badge on all sizes
   */
  discount?: {
    percentage: number;
    validUntil: Date;
  };
  
  /** Timestamp when item was created */
  createdAt?: Date;
  
  /** Timestamp when item was last updated */
  updatedAt?: Date;
}
