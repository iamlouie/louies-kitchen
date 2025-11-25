import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/pages/home/home.component').then(m => m.HomeComponent),
    title: "Louie's Kitchen - Home"
  },
  {
    path: 'menu',
    loadComponent: () => import('./components/pages/menu/menu.component').then(m => m.MenuComponent),
    title: "Menu - Louie's Kitchen"
  },
  {
    path: 'menu/:id',
    loadComponent: () => import('./components/pages/menu-item/menu-item.component').then(m => m.MenuItemComponent),
    title: "Menu Item - Louie's Kitchen"
  },
  {
    path: 'reservation',
    loadComponent: () => import('./components/pages/reservation/reservation.component').then(m => m.ReservationComponent),
    title: "Reserve a Table - Louie's Kitchen"
  },
  {
    path: 'reservation/success',
    loadComponent: () => import('./components/pages/reservation-success/reservation-success.component').then(m => m.ReservationSuccessComponent),
    title: "Reservation Confirmed - Louie's Kitchen"
  },
  {
    path: 'reviews',
    loadComponent: () => import('./components/pages/reviews/reviews.component').then(m => m.ReviewsComponent),
    title: "Reviews - Louie's Kitchen"
  },
  {
    path: 'admin',
    loadComponent: () => import('./components/pages/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent),
    title: "Admin Dashboard - Louie's Kitchen",
    // canActivate: [AdminGuard] // Add this later when auth is implemented
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];
