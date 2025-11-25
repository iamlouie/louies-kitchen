import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
// import { MenuService } from '../../../services/menu.service';
import { MenuItem } from '../../../models/menu-item.model';

/**
 * HomeComponent
 * Landing page with hero section and featured items
 * 
 * @responsive
 * - Mobile: Hero 3:2 ratio, 1 column featured grid
 * - Tablet: 2 column featured grid
 * - Desktop: 3 column featured grid, larger hero
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  featuredItems: MenuItem[] = [];

  constructor() {}

  ngOnInit(): void {
    this.loadFeaturedItems();
  }

  /**
   * Load featured menu items
   */
  loadFeaturedItems(): void {
    // Comment out Firebase call until configured
    // this.menuService.getAllMenuItems().subscribe({
    //   next: (items) => {
    //     // Get first 3 items as featured for demo
    //     this.featuredItems = items.slice(0, 3);
    //   },
    //   error: (error) => console.error('Error loading featured items:', error)
    // });
    
    // Use mock data for now
    this.featuredItems = [];
  }
}
