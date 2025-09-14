import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
  animations: [
    trigger('listIn', [
      transition(':enter', [
        query('.feat', [
          style({ opacity: 0, transform: 'translateY(8px)' }),
          stagger(80, animate('300ms ease', style({ opacity: 1, transform: 'none' })))
        ])
      ])
    ])
  ]
})
export class HomeComponent {}
