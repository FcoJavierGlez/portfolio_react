import type { Project } from "@/interfaces/project.interface";

// const URL = import.meta.env.BASE_URL;

export const projects: Project[] = [
  {
    title: 'Ever Shopping | E-commerce - API REST',
    kind: 'Backend',
    description:
      `E-commerce API REST construído en NestJS.
      Autenticación y autorización mediante JWT. Carrito persistente y gestión inteligente de pedidos, búsquedas por tags y nombre, 
      sugerencias de artículos, reseñas de productos comprados y artículos guardados como favoritos. Gestión de usuarios, 
      envío de correos, etc`,
    images: [
      `/images/projects/ever-shopping_nestjs/endpoints_1.png`,
      `/images/projects/ever-shopping_nestjs/endpoints_2.png`,
      `/images/projects/ever-shopping_nestjs/endpoints_3.png`,
      `/images/projects/ever-shopping_nestjs/endpoints_4.png`,
      `/images/projects/ever-shopping_nestjs/endpoints_5.png`,
      `/images/projects/ever-shopping_nestjs/endpoints_6.png`,
      `/images/projects/ever-shopping_nestjs/postman_1.png`,
      `/images/projects/ever-shopping_nestjs/postman_2.png`,
    ],
    tech: ['NestJS', 'Docker', 'PostgreSQL', 'JWT', 'Nodemailer', 'Swagger', 'TypeScript'],
    links: {
      github: 'https://github.com/FcoJavierGlez/ever-shopping',
      // preview: 'https://example.com',
      // youtube: 'https://www.youtube.com',
    },
  },
  {
    title: 'Amazona | E-commerce - Amazon like',
    kind: 'Fullstack',
    description:
      `Tienda online inspirada en Amazon con carrito persistente, búsqueda de productos por etiquetas o nombre, 
      sugerencia de productos similares, uso de token para enrutamientos seguros, etc.`,
    images: [
      `/images/projects/amazona/book_1.png`,
      `/images/projects/amazona/game_1.png`,
      `/images/projects/amazona/cart_1.png`,
      `/images/projects/amazona/shopping_cart_1.png`,
      `/images/projects/amazona/pay_1.png`,
    ],
    tech: ['Angular 12', 'Angular Material', 'Bootstrap 5', 'MongoDB', 'TypeScript'],
    links: {
      github: 'https://github.com/FcoJavierGlez/tienda-online',
      // preview: 'https://example.com',
      youtube: 'https://www.youtube.com/watch?v=g4le1tt5_as',
    },
  },
]