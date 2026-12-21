import type { Experience } from "@/interfaces/experience.interface";

export const experiences: Experience[] = [
  {
    role: 'QA Automation Engineer | QA DevOps (CI/CD)',
    company: 'NTT DATA',
    period: 'Noviembre 2021 - Mayo 2026',
    description:
      `Inicié mi carrera realizando el mantenimiento de una Web hecha con AngularJS. 
      Continué como QA Automation Tester creando baterias de pruebas automatizadas con Java, 
      Selenium y Cucumber; realicé pruebas de regresión y analicé los resultados para 
      verificar que los datos eran correctos. Logré remodelar un proyecto incrementando 
      la eficiencia en la creación de pruebas. Desarrollé un artefacto para la certificación 
      automatizada de proyectos de Rally Software a través de peticiones a su API y desplegando 
      el artefacto con pipelines de Jenkins.`,
      link: { label: 'Saber más sobre NTT DATA', href: 'https://es.nttdata.com/' },
  },
]