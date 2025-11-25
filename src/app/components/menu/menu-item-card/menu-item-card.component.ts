import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { MenuItem } from '../../../models/menu-item.model';

/**
 * MenuItemCardComponent
 * Reusable card component for displaying menu items
 * 
 * @responsive
 * - Mobile: 100% width, 18/15/14px text, no hover
 * - Tablet: 50% width, moderate spacing
 * - Desktop: 25-33% width, 22/17/15px text, hover elevation
 */
@Component({
  selector: 'app-menu-item-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatChipsModule,
    MatButtonModule
  ],
  templateUrl: './menu-item-card.component.html',
  styleUrls: ['./menu-item-card.component.scss']
})
export class MenuItemCardComponent {
  @Input() menuItem!: MenuItem;

  constructor(private router: Router) {}

  /**
   * Navigate to menu item detail page
   */
  viewDetails(): void {
    if (this.menuItem.id) {
      this.router.navigate(['/menu', this.menuItem.id]);
    }
  }

  /**
   * Get dietary icon based on tag
   * @responsive Icons scale with card size
   */
  getDietaryIcon(tag: string): string {
    const iconMap: { [key: string]: string } = {
      'vegetarian': 'eco',
      'vegan': 'spa',
      'gluten-free': 'grain',
      'dairy-free': 'no_meals',
      'spicy': 'local_fire_department',
      'halal': 'restaurant',
      'kosher': 'stars'
    };
    return iconMap[tag.toLowerCase()] || 'label';
  }

  /**
   * Generate star rating array
   */
  getStarArray(): number[] {
    const rating = Math.round(this.menuItem.ratings || 0);
    return Array(5).fill(0).map((_, i) => i < rating ? 1 : 0);
  }
}
