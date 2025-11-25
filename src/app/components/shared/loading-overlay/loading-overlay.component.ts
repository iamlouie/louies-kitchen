import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { LoadingService } from '../../../services/loading.service';
import { Subject, takeUntil } from 'rxjs';

/**
 * LoadingOverlayComponent
 * Full-screen loading overlay with Material spinner
 * 
 * @responsive
 * - Mobile: 40px spinner, full-width message
 * - Tablet: 50px spinner, centered layout
 * - Desktop: 60px spinner, horizontal layout option
 */
@Component({
  selector: 'app-loading-overlay',
  standalone: true,
  imports: [CommonModule, MatProgressSpinnerModule],
  templateUrl: './loading-overlay.component.html',
  styleUrls: ['./loading-overlay.component.scss']
})
export class LoadingOverlayComponent implements OnInit, OnDestroy {
  isLoading = false;
  loadingMessage = 'Loading...';
  private destroy$ = new Subject<void>();

  constructor(private loadingService: LoadingService) {}

  ngOnInit(): void {
    // Subscribe to loading state
    this.loadingService.loading$
      .pipe(takeUntil(this.destroy$))
      .subscribe((loading: boolean) => {
        this.isLoading = loading;
        // Prevent body scroll when loading
        if (loading) {
          document.body.style.overflow = 'hidden';
        } else {
          document.body.style.overflow = '';
        }
      });

    // Subscribe to loading message
    this.loadingService.loadingMessage$
      .pipe(takeUntil(this.destroy$))
      .subscribe((message: string) => {
        this.loadingMessage = message;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    // Cleanup body scroll
    document.body.style.overflow = '';
  }

  /**
   * Get responsive spinner size
   * @responsive
   * Mobile: 40px
   * Tablet: 50px
   * Desktop: 60px
   */
  getSpinnerSize(): number {
    if (typeof window === 'undefined') return 40;
    
    const width = window.innerWidth;
    if (width < 600) return 40; // Mobile
    if (width < 900) return 50; // Tablet
    return 60; // Desktop
  }
}
