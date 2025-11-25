import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig, MatSnackBarHorizontalPosition, MatSnackBarVerticalPosition } from '@angular/material/snack-bar';

/**
 * SnackbarService
 * Handles all user notifications with responsive design
 * 
 * @responsive
 * - Mobile: Full-width snackbar at bottom, larger text
 * - Tablet: Centered snackbar with medium width
 * - Desktop: Right-aligned snackbar with fixed width
 */
@Injectable({
  providedIn: 'root'
})
export class SnackbarService {
  private isMobile = false;
  private isTablet = false;

  constructor(private snackBar: MatSnackBar) {
    this.detectScreenSize();
    window.addEventListener('resize', () => this.detectScreenSize());
  }

  /**
   * Detect screen size for responsive behavior
   * @private
   */
  private detectScreenSize(): void {
    const width = window.innerWidth;
    this.isMobile = width < 600;
    this.isTablet = width >= 600 && width < 900;
  }

  /**
   * Get responsive configuration
   * @private
   */
  private getResponsiveConfig(customConfig?: Partial<MatSnackBarConfig>): MatSnackBarConfig {
    let horizontalPosition: MatSnackBarHorizontalPosition = 'end';
    let verticalPosition: MatSnackBarVerticalPosition = 'bottom';
    let panelClass: string[] = ['custom-snackbar'];

    if (this.isMobile) {
      // Mobile: Full-width at bottom
      horizontalPosition = 'center';
      verticalPosition = 'bottom';
      panelClass.push('snackbar-mobile');
    } else if (this.isTablet) {
      // Tablet: Centered
      horizontalPosition = 'center';
      verticalPosition = 'bottom';
      panelClass.push('snackbar-tablet');
    } else {
      // Desktop: Right-aligned
      horizontalPosition = 'end';
      verticalPosition = 'bottom';
      panelClass.push('snackbar-desktop');
    }

    return {
      duration: 3000,
      horizontalPosition,
      verticalPosition,
      panelClass,
      ...customConfig
    };
  }

  /**
   * Show success message
   * @responsive Green snackbar, full-width on mobile
   */
  showSuccess(message: string, duration: number = 3000): void {
    const config = this.getResponsiveConfig({
      duration,
      panelClass: ['custom-snackbar', 'snackbar-success', this.isMobile ? 'snackbar-mobile' : '']
    });

    this.snackBar.open(message, 'Close', config);
  }

  /**
   * Show error message
   * @responsive Red snackbar, full-width on mobile, longer duration
   */
  showError(message: string, duration: number = 5000): void {
    const config = this.getResponsiveConfig({
      duration,
      panelClass: ['custom-snackbar', 'snackbar-error', this.isMobile ? 'snackbar-mobile' : '']
    });

    this.snackBar.open(message, 'Close', config);
  }

  /**
   * Show warning message
   * @responsive Orange snackbar, full-width on mobile
   */
  showWarning(message: string, duration: number = 4000): void {
    const config = this.getResponsiveConfig({
      duration,
      panelClass: ['custom-snackbar', 'snackbar-warning', this.isMobile ? 'snackbar-mobile' : '']
    });

    this.snackBar.open(message, 'Close', config);
  }

  /**
   * Show info message
   * @responsive Blue snackbar, full-width on mobile
   */
  showInfo(message: string, duration: number = 3000): void {
    const config = this.getResponsiveConfig({
      duration,
      panelClass: ['custom-snackbar', 'snackbar-info', this.isMobile ? 'snackbar-mobile' : '']
    });

    this.snackBar.open(message, 'Close', config);
  }

  /**
   * Show message with custom action button
   * @responsive Action button always visible on all sizes
   */
  showWithAction(
    message: string, 
    actionText: string, 
    callback: () => void, 
    duration: number = 5000
  ): void {
    const config = this.getResponsiveConfig({ duration });

    const snackBarRef = this.snackBar.open(message, actionText, config);

    snackBarRef.onAction().subscribe(() => {
      callback();
    });
  }

  /**
   * Show loading message
   * @responsive No dismiss button, full-width on mobile
   */
  showLoading(message: string = 'Loading...'): void {
    const config = this.getResponsiveConfig({
      duration: 0, // No auto-dismiss
      panelClass: ['custom-snackbar', 'snackbar-loading', this.isMobile ? 'snackbar-mobile' : '']
    });

    this.snackBar.open(message, undefined, config);
  }

  /**
   * Dismiss all snackbars
   * @responsive Works on all screen sizes
   */
  dismiss(): void {
    this.snackBar.dismiss();
  }

  /**
   * Show custom snackbar with full configuration
   * @responsive Uses responsive positioning
   */
  showCustom(message: string, action?: string, config?: Partial<MatSnackBarConfig>): void {
    const responsiveConfig = this.getResponsiveConfig(config);
    this.snackBar.open(message, action, responsiveConfig);
  }

  /**
   * Show reservation confirmation
   * @responsive Special notification for bookings
   */
  showReservationConfirmed(confirmationCode: string): void {
    this.showSuccess(
      `Reservation confirmed! Your code: ${confirmationCode}`,
      6000
    );
  }

  /**
   * Show order status update
   * @responsive Used for real-time updates
   */
  showOrderUpdate(status: string): void {
    this.showInfo(`Order ${status}`, 4000);
  }

  /**
   * Show network error
   * @responsive Longer duration for error messages
   */
  showNetworkError(): void {
    this.showError(
      this.isMobile 
        ? 'No internet connection' 
        : 'Network error. Please check your connection.',
      7000
    );
  }

  /**
   * Show saved successfully message
   * @responsive Quick confirmation
   */
  showSaved(): void {
    this.showSuccess('Saved successfully', 2000);
  }

  /**
   * Show deleted successfully message
   * @responsive Quick confirmation
   */
  showDeleted(): void {
    this.showSuccess('Deleted successfully', 2000);
  }

  /**
   * Show undo action
   * @responsive Action snackbar with undo button
   */
  showUndoAction(message: string, undoCallback: () => void): void {
    this.showWithAction(message, 'Undo', undoCallback, 5000);
  }
}
