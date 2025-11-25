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
  QueryConstraint
} from '@angular/fire/firestore';
import { Observable, from, map, catchError, of } from 'rxjs';
import { MenuItem } from '../models';

/**
 * MenuService
 * Handles all Firestore operations for menu items
 * 
 * @responsive
 * - Mobile: Load items in smaller batches (6 items)
 * - Tablet: Load 9 items per batch
 * - Desktop: Load 12 items per batch
 */
@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private readonly collectionName = 'menuItems';

  constructor(private firestore: Firestore) {}

  /**
   * Get all menu items
   * @param limitCount Optional limit for pagination (responsive)
   */
  getAllMenuItems(limitCount?: number): Observable<MenuItem[]> {
    const menuCollection = collection(this.firestore, this.collectionName);
    const constraints: QueryConstraint[] = [
      orderBy('name', 'asc')
    ];
    
    if (limitCount) {
      constraints.push(limit(limitCount));
    }

    const q = query(menuCollection, ...constraints);
    
    return collectionData(q, { idField: 'id' }) as Observable<MenuItem[]>;
  }

  /**
   * Get menu items by category
   * @responsive Used for category filtering on all screen sizes
   */
  getMenuItemsByCategory(category: string, limitCount?: number): Observable<MenuItem[]> {
    const menuCollection = collection(this.firestore, this.collectionName);
    const constraints: QueryConstraint[] = [
      where('category', '==', category),
      orderBy('name', 'asc')
    ];
    
    if (limitCount) {
      constraints.push(limit(limitCount));
    }

    const q = query(menuCollection, ...constraints);
    
    return collectionData(q, { idField: 'id' }) as Observable<MenuItem[]>;
  }

  /**
   * Get available menu items only
   * @responsive Default view for customers on all devices
   */
  getAvailableMenuItems(limitCount?: number): Observable<MenuItem[]> {
    const menuCollection = collection(this.firestore, this.collectionName);
    const constraints: QueryConstraint[] = [
      where('isAvailable', '==', true),
      orderBy('name', 'asc')
    ];
    
    if (limitCount) {
      constraints.push(limit(limitCount));
    }

    const q = query(menuCollection, ...constraints);
    
    return collectionData(q, { idField: 'id' }) as Observable<MenuItem[]>;
  }

  /**
   * Get featured/popular items
   * @responsive Show on homepage - 3 (mobile), 4 (tablet), 6 (desktop)
   */
  getFeaturedItems(limitCount: number = 6): Observable<MenuItem[]> {
    const menuCollection = collection(this.firestore, this.collectionName);
    const q = query(
      menuCollection,
      where('isAvailable', '==', true),
      orderBy('ratings', 'desc'),
      limit(limitCount)
    );
    
    return collectionData(q, { idField: 'id' }) as Observable<MenuItem[]>;
  }

  /**
   * Get single menu item by ID
   * @responsive Used for detail page on all screen sizes
   */
  getMenuItemById(id: string): Observable<MenuItem | null> {
    const menuDoc = doc(this.firestore, `${this.collectionName}/${id}`);
    return docData(menuDoc, { idField: 'id' }).pipe(
      map(data => data as MenuItem),
      catchError(() => of(null))
    ) as Observable<MenuItem | null>;
  }

  /**
   * Search menu items by name or description
   * @responsive Search results adapt to screen size
   */
  searchMenuItems(searchTerm: string): Observable<MenuItem[]> {
    const menuCollection = collection(this.firestore, this.collectionName);
    
    // Note: Firestore doesn't support full-text search natively
    // This is a basic implementation - consider using Algolia for production
    return this.getAllMenuItems().pipe(
      map(items => items.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      ))
    );
  }

  /**
   * Create new menu item
   * @responsive Admin-only, form adapts to screen size
   */
  createMenuItem(menuItem: Omit<MenuItem, 'id'>): Observable<string> {
    const menuCollection = collection(this.firestore, this.collectionName);
    const itemToCreate = {
      ...menuItem,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    return from(addDoc(menuCollection, itemToCreate)).pipe(
      map(docRef => docRef.id),
      catchError(error => {
        console.error('Error creating menu item:', error);
        throw error;
      })
    );
  }

  /**
   * Update existing menu item
   * @responsive Admin-only, form adapts to screen size
   */
  updateMenuItem(id: string, updates: Partial<MenuItem>): Observable<void> {
    const menuDoc = doc(this.firestore, `${this.collectionName}/${id}`);
    const updateData = {
      ...updates,
      updatedAt: new Date()
    };
    
    return from(updateDoc(menuDoc, updateData)).pipe(
      catchError(error => {
        console.error('Error updating menu item:', error);
        throw error;
      })
    );
  }

  /**
   * Delete menu item
   * @responsive Admin-only with confirmation dialog
   */
  deleteMenuItem(id: string): Observable<void> {
    const menuDoc = doc(this.firestore, `${this.collectionName}/${id}`);
    
    return from(deleteDoc(menuDoc)).pipe(
      catchError(error => {
        console.error('Error deleting menu item:', error);
        throw error;
      })
    );
  }

  /**
   * Toggle item availability
   * @responsive Admin quick action on all devices
   */
  toggleAvailability(id: string, isAvailable: boolean): Observable<void> {
    return this.updateMenuItem(id, { isAvailable });
  }

  /**
   * Update item rating (called after new review)
   * @responsive Automatic, not user-facing
   */
  updateMenuItemRating(id: string, newRating: number, reviewCount: number): Observable<void> {
    return this.updateMenuItem(id, { 
      ratings: newRating,
      reviewCount 
    });
  }

  /**
   * Get items by dietary tags
   * @responsive Filter option on all screen sizes
   */
  getItemsByDietaryTags(tags: string[]): Observable<MenuItem[]> {
    const menuCollection = collection(this.firestore, this.collectionName);
    const q = query(
      menuCollection,
      where('dietaryTags', 'array-contains-any', tags),
      where('isAvailable', '==', true)
    );
    
    return collectionData(q, { idField: 'id' }) as Observable<MenuItem[]>;
  }
}
