/**
 * Shared TypeScript types for portfolio content.
 * Keeping types in a dedicated file helps TypeScript catch missing or mistyped fields.
 */

export interface SiteIdentity {
  fullName: string
  brandName: string
  positioning: string
  currentRole: string
  organization: string
}
