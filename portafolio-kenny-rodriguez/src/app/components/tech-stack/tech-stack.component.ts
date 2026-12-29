import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Technology } from '../../models/portfolio.models';

// Sección de tecnologías, separadas en tres grupos
@Component({
  selector: 'app-tech-stack',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tech-stack.component.html',
  styleUrls: ['./tech-stack.component.scss']
})
export class TechStackComponent {
  @Input() technologies: Technology[] = [];

  // Solo las de frontend
  getFrontendTech(): Technology[] {
    const frontendNames = ['HTML', 'CSS', 'Javascript', 'Typescript', 'React', 'Angular', 'Next.js', 'Tailwind CSS', 'Material UI'];
    return this.technologies.filter(tech => 
      frontendNames.includes(tech.name)
    );
  }

  // Solo las de backend
  getBackendTech(): Technology[] {
    const backendNames = ['.NET', 'C#', 'Django', 'Python', 'Microsoft SQL Server', 'PostgreSQL'];
    return this.technologies.filter(tech => 
      backendNames.includes(tech.name)
    );
  }

  // Solo las herramientas
  getToolsTech(): Technology[] {
    const toolsNames = ['Git', 'GitHub', 'Docker', 'Postman', 'Microsoft Azure'];
    return this.technologies.filter(tech => 
      toolsNames.includes(tech.name)
    );
  }
}
