import type {
  AboutPreviewContent,
  FooterContent,
  IntroContent,
  NavItem,
  SiteIdentity,
} from '../types/portfolio'

/**
 * Single source of truth for all Phase 2 portfolio content.
 *
 * Notice how keeping copy separate from UI components lets you update text
 * safely in one place without touching layout or styling code.
 *
 * Only verified identity details supplied by the owner are included here.
 */

export const navItems: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'Introduction', href: '#introduction' },
  { label: 'About', href: '#about' },
]

export const siteIdentity: SiteIdentity = {
  fullName: 'Mamman Haruna Alharun',
  firstLines: ['Mamman Haruna'],
  lastLine: 'Alharun',
  brandName: 'Alharun Junior',
  positioning:
    'Digital Technology & Innovation Enthusiast, Software Development Learner, and Community Development Advocate.',
  currentRole: 'Founder & Executive Director',
  organization: 'ACIF',
  portraitSrc: '/images/alharun-portrait.jpg',
  portraitAlt: 'Portrait of Mamman Haruna Alharun (Alharun Junior)',
  portraitCaption: 'Alharun Junior — Founder & Executive Director, ACIF',
}

export const introContent: IntroContent = {
  index: '01',
  label: 'Professional Introduction',
  leadStatement:
    'Guided by curiosity for digital technology, steady growth in software development, and a commitment to community development.',
  summary:
    'I am Mamman Haruna Alharun—known as Alharun Junior—serving as Founder & Executive Director of ACIF. My work and learning sit at the intersection of technology, innovation, and thoughtful community leadership.',
  pillars: [
    {
      index: '01',
      title: 'Digital Technology & Innovation',
      description:
        'Exploring how modern digital tools and ideas can be applied thoughtfully to everyday challenges.',
    },
    {
      index: '02',
      title: 'Software Development Learner',
      description:
        'Building practical software fundamentals step by step through hands-on learning and clean engineering practices.',
    },
    {
      index: '03',
      title: 'Community Development Advocate',
      description:
        'Supporting meaningful community-focused progress through leadership as Founder & Executive Director of ACIF.',
    },
  ],
}

export const aboutPreviewContent: AboutPreviewContent = {
  index: '02',
  label: 'About Me',
  heading: 'Building with clarity, learning with purpose.',
  paragraphs: [
    'This portfolio represents the personal and professional home of Mamman Haruna Alharun (Alharun Junior). It is being built intentionally—prioritizing substance, honest representation, and clean design over clutter.',
    'Alongside my role as Founder & Executive Director of ACIF, I am actively learning software development and exploring digital innovation to deepen the way I think, collaborate, and contribute to community development.',
  ],
  facts: [
    { label: 'Full Name', value: 'Mamman Haruna Alharun' },
    { label: 'Brand', value: 'Alharun Junior' },
    { label: 'Current Role', value: 'Founder & Executive Director, ACIF' },
    {
      label: 'Core Focus',
      value: 'Digital Technology, Software Learning & Community Development',
    },
  ],
  noteTitle: 'Portfolio in Progress',
  noteBody:
    'Detailed biography, verified projects, and direct contact links will be introduced in upcoming phases as each section is reviewed and approved.',
}

export const footerContent: FooterContent = {
  roleLine: 'Founder & Executive Director, ACIF',
  upcomingNote:
    'Direct contact channels, social links, and selected work will be added in Phase 3.',
}
