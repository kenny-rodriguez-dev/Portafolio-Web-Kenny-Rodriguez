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
    const frontendNames = ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Angular', 'HTML', 'CSS', 'Tailwind CSS', 'Material UI', 'Bootstrap'];
    return this.technologies.filter(tech => 
      frontendNames.includes(tech.name)
    );
  }

  // Solo las de backend
  getBackendTech(): Technology[] {
    const backendNames = ['C#', '.NET', 'Entity Framework Core', 'Microsoft SQL Server', 'Python', 'Django', 'PostgreSQL'];
    return this.technologies.filter(tech => 
      backendNames.includes(tech.name)
    );
  }

  // Solo las herramientas
  getToolsTech(): Technology[] {
    const toolsNames = ['Docker', 'Microsoft Azure', 'Git', 'GitHub', 'Swagger', 'Postman', 'Visual Studio', 'VS Code'];
    return this.technologies.filter(tech => 
      toolsNames.includes(tech.name)
    );
  }
}
