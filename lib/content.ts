import type { LocalizedString } from './i18n'

const L = (en: string, es: string): LocalizedString => ({ en, es })

export const APP_URL = 'https://app.stratixsolutions.us'
export const LINKEDIN_URL = 'https://www.linkedin.com/company/stratix-communications/'

export const COPY_RAW = {
  brand: {
    name: 'Stratix Solutions',
    sub: L('by Eminat Group', 'by Eminat Group'),
  },
  nav: {
    features: L('Features', 'Características'),
    modules: L('Modules', 'Módulos'),
    forWho: L('For who', 'Para quién'),
    cta: L('Sign in', 'Acceder al sistema'),
    openMenu: L('Open menu', 'Abrir menú'),
    closeMenu: L('Close menu', 'Cerrar menú'),
  },
  hero: {
    eyebrow: L('The Eminat Group operating system', 'El sistema operativo de Eminat Group'),
    title: L(
      'The operating system that runs your business.',
      'El sistema operativo de tu empresa.',
    ),
    subtitle: L(
      'Marketing, collections, HR, medical, research and more — managed in one place, by one team, with one source of truth.',
      'Marketing, cobranzas, talento humano, médico, investigación y más — gestionados en un solo lugar, por un solo equipo, con una sola fuente de verdad.',
    ),
    primary: L('Sign in', 'Acceder al sistema'),
    secondary: L('Request a demo', 'Solicitar una demo'),
  },
  trust: {
    label: L(
      'Trusted by Eminat Group companies',
      'Usado por las empresas de Eminat Group',
    ),
    badges: [
      'EMC Medical Center',
      'Vivi Negrete Foundation',
      'Premier by Eminat',
      'Eminat Mentor',
      'Eminat Research Group',
    ],
  },
  features: {
    eyebrow: L('Features', 'Características'),
    blocks: [
      {
        eyebrow: L('One place', 'Un solo lugar'),
        title: L(
          'Your entire business, under one roof.',
          'Todo tu negocio en un solo lugar.',
        ),
        body: L(
          "Stop juggling tools. Stratix Solutions brings every operation — marketing, finance, people, clients — into a single, fast workspace your whole team actually uses.",
          'Deja de pelear con mil herramientas. Stratix Solutions unifica cada operación — marketing, finanzas, personas, clientes — en un workspace rápido que todo el equipo realmente usa.',
        ),
        bullets: [
          L('One login, one source of truth', 'Un solo login, una sola fuente de verdad'),
          L('Real-time data across modules', 'Datos en tiempo real entre módulos'),
          L('Workflows your team owns', 'Procesos que tu equipo controla'),
        ],
        media: { kind: 'dashboard' as const },
      },
      {
        eyebrow: L('Built for healthcare', 'Diseñado para salud'),
        title: L(
          'Designed for medical companies.',
          'Diseñado para empresas médicas.',
        ),
        body: L(
          "Patient records, scheduling, billing and clinical workflows — built around how clinics actually run. EMC Medical Center runs daily operations on it.",
          'Historias clínicas, agenda, facturación y procesos clínicos — pensados para cómo realmente funcionan las clínicas. EMC Medical Center opera su día a día con Stratix Solutions.',
        ),
        bullets: [
          L('Patient records and history', 'Fichas e historia clínica'),
          L('Appointment scheduling', 'Agenda de citas'),
          L('Procedure billing', 'Facturación de procedimientos'),
        ],
        media: { kind: 'image' as const, src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1400&q=80', alt: L('Modern medical team', 'Equipo médico moderno') },
      },
      {
        eyebrow: L('Per area', 'Por área'),
        title: L('Every area, its own space.', 'Cada área, su propio espacio.'),
        body: L(
          'Each team gets a tailored view with the data, actions and reports they need — without losing the company-wide context.',
          'Cada equipo tiene una vista a su medida con los datos, acciones y reportes que necesita — sin perder la vista global de la empresa.',
        ),
        bullets: [
          L('Role-based dashboards', 'Dashboards por rol'),
          L('Permissions down to the action', 'Permisos a nivel de acción'),
          L('Reports your leadership reads', 'Reportes que la dirección sí lee'),
        ],
        media: { kind: 'module' as const },
      },
    ],
  },
  modules: {
    eyebrow: L('Modules', 'Módulos'),
    title: L('Eight modules. One system.', 'Ocho módulos. Un solo sistema.'),
    sub: L(
      'Pick the modules you need today. Add the rest as you grow.',
      'Empieza con los módulos que necesitas hoy. Suma el resto a medida que creces.',
    ),
  },
  forWho: {
    eyebrow: L('Who it is for', 'Para quién es'),
    title: L('Built for teams that run a lot.', 'Hecho para equipos que operan mucho.'),
    columns: [
      {
        title: L('Medical companies', 'Empresas médicas'),
        body: L(
          'Clinics, centers and medical groups that need patient records, scheduling and billing on one platform.',
          'Clínicas, centros y grupos médicos que necesitan historias, agenda y facturación en una sola plataforma.',
        ),
      },
      {
        title: L('Agencies and marketing teams', 'Agencias y marketing'),
        body: L(
          'Creative and marketing agencies that need to ship work, bill clients and report results without switching apps.',
          'Agencias creativas y de marketing que necesitan producir, facturar y reportar resultados sin cambiar de app.',
        ),
      },
      {
        title: L('Multi-brand holdings', 'Grupos y holdings multimarca'),
        body: L(
          'Holdings running several companies under one playbook — with shared admin, finance and people layers.',
          'Holdings que operan varias empresas bajo un mismo manual — con capas compartidas de administración, finanzas y personas.',
        ),
      },
    ],
  },
  stats: {
    items: [
      { value: 8, suffix: '', label: L('modules', 'módulos') },
      { value: 7, suffix: '', label: L('brands', 'marcas') },
      { value: 2, suffix: '', label: L('countries', 'países') },
      { value: 1, suffix: '', label: L('single system', 'solo sistema') },
    ],
  },
  finalCta: {
    eyebrow: L('Get started', 'Empieza ahora'),
    title: L('Start operating better today.', 'Empieza a operar mejor hoy.'),
    sub: L(
      'Sign in if you already have access — or talk to us about onboarding your team.',
      'Si ya tienes acceso, entra al sistema. Si no, hablemos sobre cómo activar a tu equipo.',
    ),
    primary: L('Sign in', 'Acceder al sistema'),
    secondary: L('Talk to us', 'Hablar con nosotros'),
  },
  footer: {
    tagline: L(
      'The operating system of Eminat Group Holding — built to run every business under one roof.',
      'El sistema operativo de Eminat Group Holding — diseñado para operar cada empresa bajo un mismo techo.',
    ),
    colProduct: L('Product', 'Producto'),
    colCompany: L('Company', 'Empresa'),
    colLegal: L('Legal', 'Legal'),
    poweredBy: 'Powered by Eminat Group · 2026',
    privacy: L('Privacy', 'Privacidad'),
    terms: L('Terms', 'Términos'),
    contact: L('Contact', 'Contacto'),
    email: 'marketing@eminat.net',
  },
} as const
