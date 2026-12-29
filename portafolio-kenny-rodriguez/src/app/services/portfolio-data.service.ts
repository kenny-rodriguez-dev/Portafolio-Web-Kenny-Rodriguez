import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { PortfolioData } from '../models/portfolio.models';

// Aquí están todos los datos del portafolio y la imagen que está abierta
@Injectable({
  providedIn: 'root'
})
export class PortfolioDataService {
  private selectedImageSource = new BehaviorSubject<string | null>(null);
  selectedImage$ = this.selectedImageSource.asObservable();

  // Abre una imagen en grande
  openImage(imageUrl: string) {
    this.selectedImageSource.next(imageUrl);
  }

  // Cierra la imagen
  closeImage() {
    this.selectedImageSource.next(null);
  }

  private data: PortfolioData = {
    title: "Kenny Alejandro Rodríguez Morocho | Portafolio",
    description: "Desarrollador full stack junior con .NET, React / Next.js, Angular y SQL Server. Mira mis proyectos, su código y sus demos.",
    image: "/assets/foto_kenny.jpg",
    avatar: "/assets/foto_kenny.jpg",
    name: "Kenny Alejandro Rodríguez Morocho",
    skill: "Desarrollador Full Stack Junior",
    location: "Milagro, Guayas, Ecuador",
    media: {
      email: "kennyrodriguezm2017@gmail.com",
      cv: "/assets/data/cv_kenny_rodriguez.pdf",
      github: "https://github.com/kenny-rodriguez-dev",
      likedin: "https://linkedin.com/in/kennyrodriguezm"
    },
    about: "Soy Ingeniero de Software, graduado en 2024. Me dedico al desarrollo web full stack: hago el backend con .NET (C#) y SQL Server, y el frontend con React / Next.js o Angular. Mis proyectos más recientes son una tienda en línea y un sistema de gestión de caja, los dos con una API en .NET, Next.js y Docker. Busco mi primer puesto como desarrollador junior, remoto o presencial en Guayaquil.",
    technologies: [
      {
        icon: "devicon-typescript-plain",
        name: "TypeScript"
      },
      {
        icon: "devicon-javascript-plain",
        name: "JavaScript"
      },
      {
        icon: "devicon-react-original",
        name: "React"
      },
      {
        icon: "devicon-nextjs-original-wordmark",
        name: "Next.js"
      },
      {
        icon: "devicon-angular-plain",
        name: "Angular"
      },
      {
        icon: "devicon-html5-plain",
        name: "HTML"
      },
      {
        icon: "devicon-css3-plain",
        name: "CSS"
      },
      {
        icon: "devicon-tailwindcss-original",
        name: "Tailwind CSS"
      },
      {
        icon: "devicon-materialui-plain",
        name: "Material UI"
      },
      {
        icon: "devicon-bootstrap-plain",
        name: "Bootstrap"
      },
      {
        icon: "devicon-csharp-plain",
        name: "C#"
      },
      {
        icon: "devicon-dotnetcore-plain",
        name: ".NET"
      },
      {
        icon: "devicon-entityframeworkcore-plain",
        name: "Entity Framework Core"
      },
      {
        icon: "devicon-microsoftsqlserver-plain",
        name: "Microsoft SQL Server"
      },
      {
        icon: "devicon-python-plain",
        name: "Python"
      },
      {
        icon: "devicon-django-plain",
        name: "Django"
      },
      {
        icon: "devicon-postgresql-plain",
        name: "PostgreSQL"
      },
      {
        icon: "devicon-docker-plain",
        name: "Docker"
      },
      {
        icon: "devicon-azure-plain",
        name: "Microsoft Azure"
      },
      {
        icon: "devicon-git-plain",
        name: "Git"
      },
      {
        icon: "devicon-github-original",
        name: "GitHub"
      },
      {
        icon: "devicon-swagger-plain",
        name: "Swagger"
      },
      {
        icon: "devicon-postman-plain",
        name: "Postman"
      },
      {
        icon: "devicon-visualstudio-plain",
        name: "Visual Studio"
      },
      {
        icon: "devicon-vscode-plain",
        name: "VS Code"
      }
    ],
    projects: [
      {
        icon: "building-2",
        title: "MiSgro",
        subtitle: "Prototipo de tienda en línea para un negocio familiar",
        description: "Tienda en línea con catálogo, carrito, cupones, opiniones, pedidos y un panel de administración con gráficos de ventas. El frontend en Next.js consume una API en .NET con SQL Server, con pruebas automáticas y Docker. Lo trabajé por etapas. La demo tiene cuentas de prueba para entrar como cliente, supervisor o administrador.",
        date: "oct 2024 - dic 2026",
        technologies: [
          {
            icon: "devicon-nextjs-original-wordmark",
            name: "Next.js"
          },
          {
            icon: "devicon-react-original",
            name: "React"
          },
          {
            icon: "devicon-tailwindcss-original",
            name: "Tailwind CSS"
          },
          {
            icon: "devicon-materialui-plain",
            name: "Material UI"
          },
          {
            icon: "devicon-dotnetcore-plain",
            name: ".NET"
          },
          {
            icon: "devicon-csharp-plain",
            name: "C#"
          },
          {
            icon: "devicon-microsoftsqlserver-plain",
            name: "Microsoft SQL Server"
          },
          {
            icon: "devicon-azure-plain",
            name: "Microsoft Azure"
          }
        ],
        image: "/assets/captura_misgro.png",
        url: "https://misgro-app-erbpecfqf8cpeafd.brazilsouth-01.azurewebsites.net/",
        github: "https://github.com/kenny-rodriguez-dev/MiSgro-2025"
      },
      {
        icon: "monitor-cog",
        title: "Sistema de Gestión de Caja",
        subtitle: "Proyecto de práctica",
        description: "Sistema para atender clientes, generar turnos y cobrar mensualidades, basado en el enunciado de una prueba técnica. Una sola API en ASP.NET Core, con arquitectura hexagonal y pruebas automáticas, sirve a dos frontends: Next.js y Angular. La demo tiene cuentas de prueba para cada rol.",
        date: "sep - dic 2026",
        technologies: [
          {
            icon: "devicon-dotnetcore-plain",
            name: ".NET"
          },
          {
            icon: "devicon-csharp-plain",
            name: "C#"
          },
          {
            icon: "devicon-microsoftsqlserver-plain",
            name: "Microsoft SQL Server"
          },
          {
            icon: "devicon-nextjs-original-wordmark",
            name: "Next.js"
          },
          {
            icon: "devicon-react-original",
            name: "React"
          },
          {
            icon: "devicon-angular-plain",
            name: "Angular"
          },
          {
            icon: "devicon-docker-plain",
            name: "Docker"
          }
        ],
        image: "/assets/captura_caja.png",
        url: "https://gestion-caja-next.vercel.app/",
        github: "https://github.com/kenny-rodriguez-dev/Sistema-Cajas"
      },
      {
        icon: "monitor-smartphone",
        title: "Scriptor",
        subtitle: "Proyecto freelance",
        description: "Sitio web para Scriptor, un servicio de redacción de currículums. Armé componentes reutilizables y un diseño que se adapta a móvil y escritorio. La demo usa datos de ejemplo.",
        date: "abr 2025 - nov 2025",
        technologies: [
          {
            icon: "devicon-nextjs-original-wordmark",
            name: "Next.js"
          },
          {
            icon: "devicon-react-original",
            name: "React"
          },
          {
            icon: "devicon-tailwindcss-original",
            name: "Tailwind CSS"
          },
          {
            icon: "devicon-materialui-plain",
            name: "Material UI"
          }
        ],
        image: "/assets/captura_scriptor.png",
        url: "https://scriptor-2025.vercel.app/",
        github: "https://github.com/kenny-rodriguez-dev/Scriptor-2025"
      },
      {
        icon: "university",
        title: "Reserva a visitantes",
        subtitle: "Proyecto de titulación, UNEMI",
        description: "Aplicación para agendar visitas a la universidad, con roles, horarios y permisos. Cada visita aprobada genera un código QR, y una cámara ESP32-CAM lo lee para registrar la entrada. La demo tiene cuentas de prueba para cada rol.",
        date: "sep 2023 - feb 2024",
        technologies: [
          {
            icon: "devicon-django-plain",
            name: "Django"
          },
          {
            icon: "devicon-python-plain",
            name: "Python"
          },
          {
            icon: "devicon-postgresql-plain",
            name: "PostgreSQL"
          }
        ],
        image: "/assets/captura_reserva_a_visitantes.png",
        url: "https://reserva-a-visitantes-2024.onrender.com",
        github: "https://github.com/kenny-rodriguez-dev/Reserva-a-visitantes-2024"
      },
      {
        icon: "hospital",
        title: "Vitalcen",
        subtitle: "Prácticas preprofesionales, Centro Médico Vitalcen",
        description: "Sitio web del centro médico, con sus especialidades, servicios de laboratorio, horarios y contacto. Definí los requisitos con la administración y lo desarrollé con SEO local.",
        date: "nov 2022 - ene 2023",
        technologies: [
          {
            icon: "devicon-html5-plain",
            name: "HTML"
          },
          {
            icon: "devicon-css3-plain",
            name: "CSS"
          },
          {
            icon: "devicon-javascript-plain",
            name: "JavaScript"
          }
        ],
        image: "/assets/captura_vitalcen.png",
        url: "https://vitalcen.com/",
        github: "https://github.com/kenny-rodriguez-dev/Vitalcen-2023"
      }
    ],
    training: [
      {
        icon: "graduation-cap",
        title: "Universidad Estatal de Milagro",
        subtitle: "Ingeniero de Software",
        description: "Carrera de tercer nivel centrada en el desarrollo de software: programación, bases de datos, arquitectura y metodologías ágiles. Título registrado en la SENESCYT.",
        date: "2018 - 2024",
        location: "Milagro, Ecuador"
      },
      {
        icon: "book-open",
        title: "Udemy",
        subtitle: "Cursos de desarrollo web",
        description: "Seis cursos terminados: JavaScript, TypeScript, React, Angular, C# y .NET con SQL Server y JWT. Los certificados están en mi LinkedIn.",
        date: "jul - ago 2026",
        location: "En línea"
      }
    ]
  };

  getData(): PortfolioData {
    return this.data;
  }
}
