import type { SiteIdentity } from '../types/portfolio'

/**
 * Single source of truth for verified personal identity details.
 * Additional sections (about, projects, links, portrait path) will be added
 * in later phases using only confirmed information.
 */
export const siteIdentity: SiteIdentity = {
  fullName: 'Mamman Haruna Alharun',
  brandName: 'Alharun Junior',
  positioning:
    'Digital Technology & Innovation Enthusiast, Software Development Learner, and Community Development Advocate.',
  currentRole: 'Founder & Executive Director',
  organization: 'ACIF',
}
