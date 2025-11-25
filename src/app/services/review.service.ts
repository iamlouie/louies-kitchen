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
  writeBatch,
  getDocs
} from '@angular/fire/firestore';
import { Observable, from, map, catchError, of, combineLatest } from 'rxjs';
import { Review } from '../models';

/**
 * ReviewService
 * Handles all Firestore operations for reviews and ratings
 * 
 * @responsive
 * - Mobile: Load 5 reviews per page with "Load more" button
 * - Tablet: Load 10 reviews per page
 * - Desktop: Load 15 reviews per page with pagination
 */
@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private readonly collectionName = 'reviews';

  constructor(private firestore: Firestore) {}

  /**
   * Get all reviews for a menu item
   * @param menuItemId Menu item ID
   * @param limitCount Number of reviews to load (responsive)
   * @responsive Pagination adapts to screen size
   */
  getReviewsByMenuItem(menuItemId: string, limitCount: number = 10): Observable<Review[]> {
    const reviewsCollection = collection(this.firestore, this.collectionName);
    const q = query(
      reviewsCollection,
      where('menuItemId', '==', menuItemId),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    
    return collectionData(q, { idField: 'id' }) as Observable<Review[]>;
  }

  /**
   * Get reviews by user
   * @responsive Used in user profile page
   */
  getReviewsByUser(userId: string): Observable<Review[]> {
    const reviewsCollection = collection(this.firestore, this.collectionName);
    const q = query(
      reviewsCollection,
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    
    return collectionData(q, { idField: 'id' }) as Observable<Review[]>;
  }

  /**
   * Get recent reviews for homepage
   * @responsive Show 3 (mobile), 4 (tablet), 6 (desktop)
   */
  getRecentReviews(limitCount: number = 6): Observable<Review[]> {
    const reviewsCollection = collection(this.firestore, this.collectionName);
    const q = query(
      reviewsCollection,
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    
    return collectionData(q, { idField: 'id' }) as Observable<Review[]>;
  }

  /**
   * Get single review by ID
   * @responsive Used for review detail/edit
   */
  getReviewById(id: string): Observable<Review | null> {
    const reviewDoc = doc(this.firestore, `${this.collectionName}/${id}`);
    return docData(reviewDoc, { idField: 'id' }).pipe(
      map(data => data as Review),
      catchError(() => of(null))
    ) as Observable<Review | null>;
  }

  /**
   * Create new review
   * @responsive Form adapts to screen size
   */
  createReview(review: Omit<Review, 'id' | 'createdAt'>): Observable<string> {
    const reviewsCollection = collection(this.firestore, this.collectionName);
    const reviewToCreate = {
      ...review,
      createdAt: new Date(),
      helpfulCount: 0,
      isHelpful: false
    };
    
    return from(addDoc(reviewsCollection, reviewToCreate)).pipe(
      map(docRef => docRef.id),
      catchError(error => {
        console.error('Error creating review:', error);
        throw error;
      })
    );
  }

  /**
   * Update existing review
   * @responsive Edit form adapts to screen size
   */
  updateReview(id: string, updates: Partial<Review>): Observable<void> {
    const reviewDoc = doc(this.firestore, `${this.collectionName}/${id}`);
    const updateData = {
      ...updates,
      updatedAt: new Date()
    };
    
    return from(updateDoc(reviewDoc, updateData)).pipe(
      catchError(error => {
        console.error('Error updating review:', error);
        throw error;
      })
    );
  }

  /**
   * Delete review
   * @responsive Confirmation dialog adapts to screen size
   */
  deleteReview(id: string): Observable<void> {
    const reviewDoc = doc(this.firestore, `${this.collectionName}/${id}`);
    
    return from(deleteDoc(reviewDoc)).pipe(
      catchError(error => {
        console.error('Error deleting review:', error);
        throw error;
      })
    );
  }

  /**
   * Mark review as helpful
   * @responsive Button available on all screen sizes
   */
  markAsHelpful(reviewId: string, currentCount: number): Observable<void> {
    return this.updateReview(reviewId, { 
      helpfulCount: currentCount + 1,
      isHelpful: true 
    });
  }

  /**
   * Add admin response to review
   * @responsive Admin-only, form in modal/dialog
   */
  addAdminResponse(reviewId: string, response: string, adminName: string): Observable<void> {
    return this.updateReview(reviewId, {
      adminResponse: {
        message: response,
        respondedAt: new Date(),
        respondedBy: adminName
      }
    });
  }

  /**
   * Calculate average rating for menu item
   * @responsive Automatic calculation after new review
   */
  calculateAverageRating(menuItemId: string): Observable<{ average: number; count: number }> {
    const reviewsCollection = collection(this.firestore, this.collectionName);
    const q = query(
      reviewsCollection,
      where('menuItemId', '==', menuItemId)
    );
    
    return from(getDocs(q)).pipe(
      map(snapshot => {
        if (snapshot.empty) {
          return { average: 0, count: 0 };
        }
        
        let total = 0;
        let count = 0;
        
        snapshot.forEach(doc => {
          const review = doc.data() as Review;
          total += review.rating;
          count++;
        });
        
        const average = Math.round((total / count) * 10) / 10; // Round to 1 decimal
        
        return { average, count };
      }),
      catchError(error => {
        console.error('Error calculating rating:', error);
        return of({ average: 0, count: 0 });
      })
    );
  }

  /**
   * Get rating distribution for menu item
   * @responsive Show in chart/graph on desktop, simple bars on mobile
   */
  getRatingDistribution(menuItemId: string): Observable<{ [key: number]: number }> {
    const reviewsCollection = collection(this.firestore, this.collectionName);
    const q = query(
      reviewsCollection,
      where('menuItemId', '==', menuItemId)
    );
    
    return from(getDocs(q)).pipe(
      map(snapshot => {
        const distribution: { [key: number]: number } = {
          1: 0, 2: 0, 3: 0, 4: 0, 5: 0
        };
        
        snapshot.forEach(doc => {
          const review = doc.data() as Review;
          distribution[review.rating]++;
        });
        
        return distribution;
      }),
      catchError(error => {
        console.error('Error getting rating distribution:', error);
        return of({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 });
      })
    );
  }

  /**
   * Check if user has already reviewed an item
   * @responsive Prevent duplicate reviews
   */
  hasUserReviewed(userId: string, menuItemId: string): Observable<boolean> {
    const reviewsCollection = collection(this.firestore, this.collectionName);
    const q = query(
      reviewsCollection,
      where('userId', '==', userId),
      where('menuItemId', '==', menuItemId),
      limit(1)
    );
    
    return from(getDocs(q)).pipe(
      map(snapshot => !snapshot.empty),
      catchError(() => of(false))
    );
  }

  /**
   * Get reviews with filters
   * @responsive Filter panel: drawer (mobile), sidebar (desktop)
   */
  getFilteredReviews(
    menuItemId: string,
    filters: {
      minRating?: number;
      maxRating?: number;
      verified?: boolean;
      withImages?: boolean;
    },
    limitCount: number = 10
  ): Observable<Review[]> {
    return this.getReviewsByMenuItem(menuItemId, 100).pipe(
      map(reviews => {
        let filtered = reviews;
        
        if (filters.minRating !== undefined) {
          filtered = filtered.filter(r => r.rating >= filters.minRating!);
        }
        
        if (filters.maxRating !== undefined) {
          filtered = filtered.filter(r => r.rating <= filters.maxRating!);
        }
        
        if (filters.verified) {
          filtered = filtered.filter(r => r.isVerified === true);
        }
        
        if (filters.withImages) {
          filtered = filtered.filter(r => r.images && r.images.length > 0);
        }
        
        return filtered.slice(0, limitCount);
      })
    );
  }

  /**
   * Batch delete reviews (admin)
   * @responsive Admin bulk action
   */
  batchDeleteReviews(reviewIds: string[]): Observable<void> {
    const batch = writeBatch(this.firestore);
    
    reviewIds.forEach(id => {
      const reviewDoc = doc(this.firestore, `${this.collectionName}/${id}`);
      batch.delete(reviewDoc);
    });
    
    return from(batch.commit()).pipe(
      catchError(error => {
        console.error('Error batch deleting reviews:', error);
        throw error;
      })
    );
  }
}
