import { Component } from '@angular/core';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-gallery',
  standalone: true,
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
  animations: [
    trigger('gridIn', [
      transition(':enter', [
        query('.tile', [
          style({ opacity: 0, transform: 'scale(0.95)' }),
          stagger(50, animate('220ms ease', style({ opacity: 1, transform: 'scale(1)' })))
        ])
      ])
    ])
  ]
})
export class GalleryComponent {
  items = Array.from({ length: 8 }, (_, i) => i + 1);
}
