import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReviewService } from '../../../services/review.service';
import { Review } from '../../../models/review.model';
import { Subject, takeUntil } from 'rxjs';

/**
 * ReviewListComponent
 * Displays customer reviews with filtering and sorting
 * 
 * @responsive
 * - Mobile: 1 column, compact cards, star ratings
 * - Tablet: 2 columns, moderate spacing
 * - Desktop: 2-3 columns, full details
 */
@Component({
  selector: 'app-review-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatFormFieldModule
  ],
  templateUrl: './review-list.component.html',
  styleUrls: ['./review-list.component.scss']
})
export class ReviewListComponent implements OnInit, OnDestroy {
  @Input() menuItemId?: string;
  
  reviews: Review[] = [];
  filteredReviews: Review[] = [];
  isLoading = true;
  sortBy: 'recent' | 'rating-high' | 'rating-low' | 'helpful' = 'recent';
  filterRating: number | null = null;
  
  private destroy$ = new Subject<void>();

  constructor(private reviewService: ReviewService) {}

  ngOnInit(): void {
    this.loadReviews();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Load reviews from Firestore
   * @responsive Shows loading spinner
   */
  loadReviews(): void {
    this.isLoading = true;
    
    if (this.menuItemId) {
      this.reviewService.getReviewsByMenuItem(this.menuItemId)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (reviews) => {
            this.reviews = reviews;
            this.applyFilters();
            this.isLoading = false;
          },
          error: (error) => {
            console.error('Error loading reviews:', error);
            this.isLoading = false;
          }
        });
    }
  }

  /**
   * Apply filters and sorting
   * @responsive Updates grid layout
   */
  applyFilters(): void {
    let filtered = [...this.reviews];

    // Filter by rating
    if (this.filterRating) {
      filtered = filtered.filter(review => review.rating === this.filterRating);
    }

    // Sort reviews
    switch (this.sortBy) {
      case 'recent':
        filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        break;
      case 'rating-high':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'rating-low':
        filtered.sort((a, b) => a.rating - b.rating);
        break;
      case 'helpful':
        filtered.sort((a, b) => (b.helpfulCount || 0) - (a.helpfulCount || 0));
        break;
    }

    this.filteredReviews = filtered;
  }

  /**
   * Mark review as helpful
   */
  markHelpful(reviewId: string): void {
    if (reviewId) {
      const review = this.reviews.find(r => r.id === reviewId);
      if (review) {
        const currentCount = review.helpfulCount || 0;
        this.reviewService.markAsHelpful(reviewId, currentCount).subscribe({
          next: () => {
            review.helpfulCount = currentCount + 1;
          },
          error: (error) => console.error('Error marking helpful:', error)
        });
      }
    }
  }

  /**
   * Generate star array for rating
   */
  getStarArray(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i < rating ? 1 : 0);
  }

  /**
   * Format timestamp to readable date
   */
  formatDate(timestamp: Date): string {
    return timestamp.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  }

  /**
   * Track reviews by ID
   */
  trackByReviewId(index: number, review: Review): string {
    return review.id || index.toString();
  }
}
