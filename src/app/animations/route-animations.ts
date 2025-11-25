import {
  trigger,
  transition,
  style,
  query,
  animate,
  group,
  animateChild
} from '@angular/animations';

// Fast fade animation (20ms) - optimized for mobile
export const fadeAnimation = trigger('routeAnimations', [
  transition('* <=> *', [
    query(':enter, :leave', [
      style({
        position: 'absolute',
        width: '100%',
        opacity: 0
      })
    ], { optional: true }),
    query(':enter', [
      animate('20ms ease-in', style({ opacity: 1 }))
    ], { optional: true })
  ])
]);

// Slide animation (25ms) - optimized for mobile
export const slideAnimation = trigger('routeAnimations', [
  transition('* => *', [
    query(':enter, :leave', [
      style({
        position: 'absolute',
        width: '100%'
      })
    ], { optional: true }),
    group([
      query(':leave', [
        animate('25ms ease-out', style({
          transform: 'translateX(-5%)',
          opacity: 0
        }))
      ], { optional: true }),
      query(':enter', [
        style({
          transform: 'translateX(5%)',
          opacity: 0
        }),
        animate('25ms ease-in', style({
          transform: 'translateX(0)',
          opacity: 1
        }))
      ], { optional: true })
    ])
  ])
]);

// Combined fade-slide animation (30ms) - smooth but fast
export const fadeSlideAnimation = trigger('routeAnimations', [
  transition('* <=> *', [
    style({ position: 'relative' }),
    query(':enter, :leave', [
      style({
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        minHeight: '100vh'
      })
    ], { optional: true }),
    query(':enter', [
      style({
        opacity: 0,
        transform: 'translateY(10px)'
      })
    ], { optional: true }),
    group([
      query(':leave', [
        animate('30ms ease-out', style({
          opacity: 0
        }))
      ], { optional: true }),
      query(':enter', [
        animate('30ms ease-in', style({
          opacity: 1,
          transform: 'translateY(0)'
        }))
      ], { optional: true }),
      query('@*', animateChild(), { optional: true })
    ])
  ])
]);

// Scale animation (20ms) - subtle zoom effect
export const scaleAnimation = trigger('routeAnimations', [
  transition('* <=> *', [
    query(':enter, :leave', [
      style({
        position: 'absolute',
        width: '100%'
      })
    ], { optional: true }),
    query(':enter', [
      style({
        opacity: 0,
        transform: 'scale(0.98)'
      }),
      animate('20ms ease-in', style({
        opacity: 1,
        transform: 'scale(1)'
      }))
    ], { optional: true })
  ])
]);
