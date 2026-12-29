import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconButtonComponent } from '../icon-button/icon-button.component';

// Pie de página
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, IconButtonComponent],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  year = new Date().getFullYear(); // Año actual
}
