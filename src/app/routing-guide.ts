// ============================================
// ROUTING CONFIGURATION GUIDE
// ============================================

/**
 * Available Routes:
 * 
 * / (home)                    - HomePage
 * /menu                       - MenuPage (all menu items)
 * /menu/:id                   - MenuItemPage (single item details)
 * /reservation                - ReservationPage (booking form)
 * /reservation/success        - ReservationSuccessPage
 * /reviews                    - ReviewsPage
 * /admin                      - AdminDashboardPage (requires auth - to be added)
 * 
 * All routes use lazy loading for optimal performance
 */

/**
 * Route Animations:
 * 
 * - fadeAnimation: 20ms fade transition
 * - slideAnimation: 25ms slide transition
 * - fadeSlideAnimation: 30ms combined (currently active)
 * - scaleAnimation: 20ms scale effect
 * 
 * All animations are optimized for mobile (15-30ms range)
 * Change animation in app.component.ts by importing different animation
 */

/**
 * Page Layout:
 * 
 * All pages use PageWrapperComponent which provides:
 * - Max-width: 1200px (centered on large screens)
 * - Responsive padding: 24px (mobile) to 32px (desktop)
 * - Vertical spacing: 32px top / 64px bottom (mobile)
 *                     48px top / 96px bottom (desktop)
 * 
 * Page Header available via:
 * <div class="page-header">
 *   <h1>Title</h1>
 *   <p>Description</p>
 * </div>
 */

export {};
