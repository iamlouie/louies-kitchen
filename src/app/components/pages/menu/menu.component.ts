import { Component } from '@angular/core';
import { MenuListComponent } from '../../menu/menu-list/menu-list.component';

/**
 * MenuPage
 * Full menu display with category filtering
 * 
 * @responsive
 * - Mobile: Full-width dropdown filter, 1 column cards
 * - Tablet: 2 column cards
 * - Desktop: 3-4 column cards
 */
@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [MenuListComponent],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent {

}
