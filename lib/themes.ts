// lib/themes.ts
export const themes = {
  salesCloser: {
    slug: 'sales-closer',
    title: 'Sales Closer',
    blurb: 'Kvalificerar leads, bokar möten och driver affären framåt.',
    gradient: 'linear-gradient(135deg,#00FFA3, #00E0B8)',
    accent: '#00FFA3',
    art: '/art/sales-closer.svg',
  },
  supportAgent: {
    slug: 'support-agent',
    title: '24/7 Support Agent',
    blurb: 'Första linjens support, svarar direkt i alla kanaler.',
    gradient: 'linear-gradient(135deg,#60A5FA, #22D3EE)',
    accent: '#60A5FA',
    art: '/art/support-agent.svg',
  },
  contentStudio: {
    slug: 'content-studio',
    title: 'Content Studio',
    blurb: 'Producerar case, bloggar och nyhetsbrev i din röst.',
    gradient: 'linear-gradient(135deg,#F472B6, #F59E0B)',
    accent: '#F472B6',
    art: '/art/content-studio.svg',
  },
  websites: {
    slug: 'websites',
    title: 'Websites',
    blurb: 'Webbplatser som är snabba, snygga och konverterar besökare till kunder.',
    gradient: 'linear-gradient(135deg,#3B82F6,#06B6D4)',
    accent: '#3B82F6',
    art: '/art/websites.svg',
  },
} as const

export type ThemeKey = keyof typeof themes
