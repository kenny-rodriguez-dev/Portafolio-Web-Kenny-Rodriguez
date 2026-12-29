// Datos de contacto
export interface Media {
  email: string;
  cv: string;
  github: string;
  likedin: string;
}

// Tecnología con su ícono
export interface Technology {
  icon: string;
  name: string;
}

// Datos de un proyecto o de un estudio
export interface Info {
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  date?: string;
  location?: string;
  certificate?: string;
  technologies?: Technology[];
  image?: string;
  url?: string;
  github?: string;
}

// Datos de una tarjeta extra
export interface Extra {
  image: string;
  title: string;
  description: string;
  url: string;
}

// Todos los datos de la página
export interface PortfolioData {
  title: string;
  description: string;
  image: string;
  avatar: string;
  name: string;
  skill: string;
  location: string;
  media: Media;
  about: string;
  technologies: Technology[];
  projects: Info[];
  training: Info[];
}
