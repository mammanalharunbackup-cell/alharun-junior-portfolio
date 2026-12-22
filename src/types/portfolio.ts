/**
 * Shared TypeScript types for portfolio content.
 * Defining clear interfaces keeps data files safe, predictable, and easy to edit.
 */

export interface NavItem {
  label: string
  href: string
}

export interface SiteIdentity {
  fullName: string
  firstLines: string[]
  lastLine: string
  brandName: string
  positioning: string
  currentRole: string
  organization: string
  portraitSrc: string
  portraitAlt: string
  portraitCaption: string
}

export interface FocusPillar {
  index: string
  title: string
  description: string
}

export interface IntroContent {
  index: string
  label: string
  leadStatement: string
  summary: string
  pillars: FocusPillar[]
}

export interface ProfileFact {
  label: string
  value: string
}

export interface AboutPreviewContent {
  index: string
  label: string
  heading: string
  paragraphs: string[]
  facts: ProfileFact[]
  noteTitle: string
  noteBody: string
}

export interface FooterContent {
  roleLine: string
  upcomingNote: string
}
