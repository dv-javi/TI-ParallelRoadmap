export type CategoryId =
  | 'hardware'
  | 'operating-systems'
  | 'networking'
  | 'windows-server'
  | 'virtualization'
  | 'cloud'
  | 'security'
  | 'scripting'
  | 'tools'
  | 'soft-skills'

export interface Category {
  id: CategoryId
  label: string
  /** CSS variable name (without var()) defined in index.css @theme */
  colorVar: string
}

export const CATEGORIES: Record<CategoryId, Category> = {
  hardware: { id: 'hardware', label: 'Hardware', colorVar: '--color-cat-hardware' },
  'operating-systems': {
    id: 'operating-systems',
    label: 'Operating Systems',
    colorVar: '--color-cat-os',
  },
  networking: { id: 'networking', label: 'Networking', colorVar: '--color-cat-networking' },
  'windows-server': {
    id: 'windows-server',
    label: 'Windows / Servers',
    colorVar: '--color-cat-windows',
  },
  virtualization: {
    id: 'virtualization',
    label: 'Virtualization & Containers',
    colorVar: '--color-cat-virtualization',
  },
  cloud: { id: 'cloud', label: 'Cloud', colorVar: '--color-cat-cloud' },
  security: { id: 'security', label: 'Security', colorVar: '--color-cat-security' },
  scripting: { id: 'scripting', label: 'Scripting & Automation', colorVar: '--color-cat-scripting' },
  tools: { id: 'tools', label: 'Tools & Service Desk', colorVar: '--color-cat-tools' },
  'soft-skills': { id: 'soft-skills', label: 'Soft Skills', colorVar: '--color-cat-softskills' },
}

export const CATEGORY_LIST = Object.values(CATEGORIES)
