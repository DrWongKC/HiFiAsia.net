/**
 * Available editorial categories for HiFiAsia articles.
 * Using `as const` satisfies `erasableSyntaxOnly` while giving strict runtime + compile-time safety.
 */
export const ARTICLE_CATEGORIES = [
  'All',
  'Reviews',
  'Amplification',
  'Digital & DACs',
  'Transducers',
  'Analog',
  'Acoustics',
] as const

export type CategoryFilter = (typeof ARTICLE_CATEGORIES)[number]
export type ArticleCategory = Exclude<CategoryFilter, 'All'>

export const SORT_OPTIONS = ['latest', 'featured', 'reading-time'] as const
export type SortOption = (typeof SORT_OPTIONS)[number]

export type ArtworkVariant =
  | 'triode-tube'
  | 'r2r-ladder'
  | 'planar-driver'
  | 'horn-waveguide'
  | 'direct-drive'
  | 'room-diffuser'

export type ThemeMode = 'dark' | 'light'

export interface Author {
  readonly name: string
  readonly role: string
  readonly location: string
}

export interface EquipmentSpec {
  readonly label: string
  readonly value: string
}

export interface ReferenceGear {
  readonly model: string
  readonly origin: string
  readonly topology: string
  readonly specs: readonly EquipmentSpec[]
}

export type ContentBlock =
  | {
      readonly type: 'paragraph'
      readonly id: string
      readonly text: string
    }
  | {
      readonly type: 'heading'
      readonly id: string
      readonly level: 2 | 3
      readonly text: string
    }
  | {
      readonly type: 'pullQuote'
      readonly id: string
      readonly quote: string
      readonly attribution?: string
    }
  | {
      readonly type: 'callout'
      readonly id: string
      readonly title: string
      readonly body: string
      readonly tone: 'technical' | 'listening'
    }
  | {
      readonly type: 'listeningNotes'
      readonly id: string
      readonly trackTitle: string
      readonly artist: string
      readonly format: string
      readonly notes: string
    }

export interface Article {
  readonly id: string
  readonly slug: string
  readonly title: string
  readonly subtitle: string
  readonly excerpt: string
  readonly category: ArticleCategory
  readonly publishedAt: string
  readonly readingTimeMinutes: number
  readonly featured: boolean
  readonly artwork: ArtworkVariant
  readonly tags: readonly string[]
  readonly author: Author
  readonly referenceGear: ReferenceGear
  readonly blocks: readonly ContentBlock[]
}

export interface ArticleFilterCriteria {
  readonly category: CategoryFilter
  readonly searchQuery: string
  readonly sortBy: SortOption
}
