import type { LocalizedString } from './i18n'

const L = (en: string, es: string): LocalizedString => ({ en, es })

export type ModuleIconKey =
  | 'marketing'
  | 'billing'
  | 'research'
  | 'medical'
  | 'accounting'
  | 'directory'
  | 'admin'
  | 'hr'

export type RawModule = {
  key: ModuleIconKey
  title: LocalizedString
  desc: LocalizedString
}

export const MODULES_RAW: RawModule[] = [
  {
    key: 'marketing',
    title: L('Marketing', 'Marketing'),
    desc: L(
      'Plan, schedule and ship every campaign in one place.',
      'Planifica, agenda y ejecuta cada campaña desde un solo lugar.',
    ),
  },
  {
    key: 'billing',
    title: L('Collections', 'Cobranzas'),
    desc: L(
      'Invoice, collect and reconcile — without spreadsheets.',
      'Factura, cobra y concilia sin hojas de cálculo.',
    ),
  },
  {
    key: 'research',
    title: L('Research', 'Investigación'),
    desc: L(
      'Run studies, capture insights, deliver reports your team trusts.',
      'Levanta estudios, captura insights y entrega reportes confiables.',
    ),
  },
  {
    key: 'medical',
    title: L('Medical', 'Médico'),
    desc: L(
      'Records, schedules and clinical workflows built for healthcare.',
      'Fichas, agenda y procesos clínicos diseñados para salud.',
    ),
  },
  {
    key: 'accounting',
    title: L('Accounting', 'Contabilidad'),
    desc: L(
      'Books, taxes and financial reports — always up to date.',
      'Libros, impuestos y reportes financieros siempre al día.',
    ),
  },
  {
    key: 'directory',
    title: L('Directory', 'Directorio'),
    desc: L(
      'Every client, vendor and partner in one searchable hub.',
      'Cada cliente, proveedor y aliado en un solo lugar.',
    ),
  },
  {
    key: 'admin',
    title: L('Administration', 'Administración'),
    desc: L(
      'Roles, permissions and company-wide controls.',
      'Roles, permisos y controles para toda la empresa.',
    ),
  },
  {
    key: 'hr',
    title: L('Human Resources', 'Talento Humano'),
    desc: L(
      'People, payroll and performance under one roof.',
      'Personas, nómina y desempeño en un solo módulo.',
    ),
  },
]
