import type { Project } from "@/interfaces/project.interface";

// const URL = import.meta.env.BASE_URL;

export const projects: Project[] = [
  //Ever-Shopping (Backend)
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
  //Teslo-Shop (React)
  {
    title: 'Teslo-Shop | E-commerce (React ver.)',
    kind: 'Frontend',
    description:
      `Tienda de ropa online basada en la marca Tesla. Autenticación y autorización con JWT. 
      Dashboard (perfil admin) con apartado de análisis de datos, gestión de productos: 
      creación, edición, eliminación y subida de imágenes. Búsqueda de productos por etiquetas o nombre. 
      Filtro de productos por categoría, precio y talla.`,
    images: [
      `/images/projects/teslo-shop_react/teslo_shop_1.png`,
      `/images/projects/teslo-shop_react/teslo_shop_2.png`,
      `/images/projects/teslo-shop_react/teslo_shop_3.png`,
      `/images/projects/teslo-shop_react/teslo_shop_4.png`,
      `/images/projects/teslo-shop_react/teslo_shop_5.png`,
      `/images/projects/teslo-shop_react/teslo_shop_6.png`,
      `/images/projects/teslo-shop_react/teslo_shop_7.png`,
    ],
    tech: ['React', 'Tailwind CSS', 'ShadCN', 'TanStack', 'Sonner', 'Zustand', 'TypeScript'],
    links: {
      github: 'https://github.com/FcoJavierGlez/Teslo-Shop_React',
      // preview: 'https://example.com',
      // youtube: 'https://www.youtube.com/watch?v=g4le1tt5_as',
    },
  },
  //Amazona (Angular)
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