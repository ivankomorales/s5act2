import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { trigger, transition, style, animate, query, group } from '@angular/animations';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  animations: [
    // Transición de página (fade + slide sutil)
    trigger('routeAnim', [
      transition('* <=> *', [
        // prepara la vista entrante/saliente
        query(':enter, :leave', [
          style({ position: 'absolute', left: 0, top: 0, width: '100%' })
        ], { optional: true }),

        group([
          query(':leave', [
            animate('250ms ease', style({ opacity: 0, transform: 'translateY(6px)' }))
          ], { optional: true }),
          query(':enter', [
            style({ opacity: 0, transform: 'translateY(-6px)' }),
            animate('300ms 80ms ease', style({ opacity: 1, transform: 'none' }))
          ], { optional: true })
        ])
      ])
    ])
  ]
})
export class App {}
