import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
// import { MenuService } from '../../../services/menu.service';
import { MenuItem } from '../../../models/menu-item.model';
import { Subject, takeUntil } from 'rxjs';
import { MenuItemCardComponent } from '../menu-item-card/menu-item-card.component';

/**
 * MenuListComponent
 * Displays menu items in responsive grid layout
 * 
 * @responsive
 * - Mobile: 1 column grid, full-width cards
 * - Tablet: 2 columns, 16px gap
 * - Desktop: 3-4 columns, 24px gap
 */
@Component({
  selector: 'app-menu-list',
  standalone: true,
  imports: [
    CommonModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    MenuItemCardComponent
  ],
  templateUrl: './menu-list.component.html',
  styleUrls: ['./menu-list.component.scss']
})
export class MenuListComponent implements OnInit, OnDestroy {
  menuItems: MenuItem[] = [];
  filteredItems: MenuItem[] = [];
  categories: string[] = ['All', 'Appetizers', 'Main Course', 'Desserts', 'Beverages'];
  selectedCategory = 'All';
  isLoading = false;
  private destroy$ = new Subject<void>();

  constructor() {}

  ngOnInit(): void {
    this.loadMenuItems();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Load all menu items from Firestore
   * @responsive Triggers loading spinner
   */
  loadMenuItems(): void {
    // TODO: Connect to Firebase - using mock data for now
    this.menuItems = this.getMockMenuItems();
    this.filterByCategory(this.selectedCategory);
  }

  /**
   * Get mock menu items for placeholder
   */
  getMockMenuItems(): MenuItem[] {
    return [
      {
        id: '1',
        name: 'Grilled Salmon',
        description: 'Fresh Atlantic salmon grilled to perfection with herbs and lemon butter sauce',
        price: 24.99,
        category: 'Main Course',
        imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400',
        isAvailable: true,
        prepTime: 25
      },
      {
        id: '2',
        name: 'Margherita Pizza',
        description: 'Classic Italian pizza with fresh mozzarella, tomatoes, and basil',
        price: 16.99,
        category: 'Main Course',
        imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
        isAvailable: true,
        prepTime: 20
      },
      {
        id: '3',
        name: 'Caesar Salad',
        description: 'Crisp romaine lettuce with parmesan cheese, croutons, and Caesar dressing',
        price: 12.99,
        category: 'Appetizers',
        imageUrl: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
        isAvailable: true,
        prepTime: 10
      },
      {
        id: '4',
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with a molten center, served with vanilla ice cream',
        price: 8.99,
        category: 'Desserts',
        imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400',
        isAvailable: true,
        prepTime: 15
      },
      {
        id: '5',
        name: 'Fresh Lemonade',
        description: 'Homemade lemonade with fresh lemons and mint',
        price: 4.99,
        category: 'Beverages',
        imageUrl: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9a?w=400',
        isAvailable: true,
        prepTime: 5
      },
      {
        id: '6',
        name: 'Spicy Chicken Wings',
        description: 'Crispy chicken wings tossed in our signature spicy buffalo sauce',
        price: 14.99,
        category: 'Appetizers',
        imageUrl: 'https://images.unsplash.com/photo-1608039755401-742074f0548d?w=400',
        isAvailable: true,
        prepTime: 20
      }
    ];
  }

  /**
   * Filter menu items by category
   * @responsive Updates grid layout
   */
  filterByCategory(category: string): void {
    this.selectedCategory = category;
    if (category === 'All') {
      this.filteredItems = this.menuItems;
    } else {
      this.filteredItems = this.menuItems.filter(item => item.category === category);
    }
  }

  /**
   * Track items by ID for performance
   */
  trackByItemId(index: number, item: MenuItem): string {
    return item.id || index.toString();
  }
}
