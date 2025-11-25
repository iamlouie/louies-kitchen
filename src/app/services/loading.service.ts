import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

/**
 * LoadingService
 * Global loading state management with Material progress indicators
 * 
 * @responsive
 * - Mobile: Full-screen overlay with spinner, prevent scrolling
 * - Tablet: Centered spinner with backdrop
 * - Desktop: Subtle progress bar at top or centered spinner
 */
@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private loadingMessageSubject = new BehaviorSubject<string>('Loading...');
  private loadingCountSubject = new BehaviorSubject<number>(0);

  /**
   * Observable for loading state
   * @responsive Components subscribe to show/hide loaders
   */
  public loading$: Observable<boolean> = this.loadingSubject.asObservable();

  /**
   * Observable for loading message
   * @responsive
   * Mobile: Show message below spinner
   * Desktop: Show message next to spinner
   */
  public loadingMessage$: Observable<string> = this.loadingMessageSubject.asObservable();

  /**
   * Observable for loading count (multiple operations)
   * @responsive Used to track concurrent operations
   */
  public loadingCount$: Observable<number> = this.loadingCountSubject.asObservable();

  constructor() {}

  /**
   * Show loading indicator
   * @param message Optional message to display
   * @responsive Triggers full-screen loader on mobile, bar on desktop
   */
  show(message: string = 'Loading...'): void {
    const currentCount = this.loadingCountSubject.value;
    this.loadingCountSubject.next(currentCount + 1);
    this.loadingMessageSubject.next(message);
    this.loadingSubject.next(true);
  }

  /**
   * Hide loading indicator
   * @responsive Hides loader when all operations complete
   */
  hide(): void {
    const currentCount = this.loadingCountSubject.value;
    const newCount = Math.max(0, currentCount - 1);
    this.loadingCountSubject.next(newCount);

    if (newCount === 0) {
      this.loadingSubject.next(false);
      this.loadingMessageSubject.next('Loading...');
    }
  }

  /**
   * Force hide all loaders
   * @responsive Emergency reset for error states
   */
  forceHide(): void {
    this.loadingCountSubject.next(0);
    this.loadingSubject.next(false);
    this.loadingMessageSubject.next('Loading...');
  }

  /**
   * Get current loading state
   * @returns boolean indicating if loading
   */
  isLoading(): boolean {
    return this.loadingSubject.value;
  }

  /**
   * Update loading message without changing state
   * @responsive Useful for multi-step operations
   */
  updateMessage(message: string): void {
    this.loadingMessageSubject.next(message);
  }

  /**
   * Wrap async operation with loading state
   * @responsive Automatically manages loader for any async operation
   */
  async wrapAsync<T>(
    operation: Promise<T>,
    message: string = 'Loading...'
  ): Promise<T> {
    this.show(message);
    try {
      const result = await operation;
      this.hide();
      return result;
    } catch (error) {
      this.hide();
      throw error;
    }
  }

  /**
   * Wrap Observable with loading state
   * @responsive For RxJS operations
   */
  wrapObservable<T>(message: string = 'Loading...'): {
    start: () => void;
    complete: () => void;
  } {
    return {
      start: () => this.show(message),
      complete: () => this.hide()
    };
  }
}
