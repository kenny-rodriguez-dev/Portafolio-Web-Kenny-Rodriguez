import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Mail, FileText, Github, Linkedin, Link, ShieldCheck, Terminal, Rabbit, BarChart4, BugOff, Backpack, GraduationCap, BoxSelect } from 'lucide-angular';

// Botón con ícono que abre un enlace
@Component({
  selector: 'app-icon-button',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './icon-button.component.html',
  styleUrls: ['./icon-button.component.scss']
})
export class IconButtonComponent {
  @Input() icon: string = '';
  @Input() url: string = '';
  @Input() text: string = '';
  @Input() solid: boolean = false;
  @Input() disableLink: boolean = false; // Para mostrar el botón sin enlace

  // Nombre de cada ícono y el ícono que le toca
  iconMap: any = {
    'mail': Mail,
    'file-text': FileText,
    'github': Github,
    'linkedin': Linkedin,
    'link': Link,
    'shield-check': ShieldCheck,
    'terminal': Terminal,
    'rabbit': Rabbit,
    'bar-chart-4': BarChart4,
    'bug-off': BugOff,
    'backpack': Backpack,
    'graduation-cap': GraduationCap,
    'box-select': BoxSelect
  };

  // Si el ícono no existe, usa uno por defecto
  get iconComponent() {
    return this.iconMap[this.icon] || BoxSelect;
  }
}
