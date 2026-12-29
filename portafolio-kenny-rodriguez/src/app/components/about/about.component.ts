import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

// Texto de "Sobre mí"
@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  @Input() description: string = '';
}
