export type CategoryId =
  | 'arts-culture'
  | 'music-nightlife'
  | 'food-drink'
  | 'outdoors-adventure'
  | 'mind-body'
  | 'ideas-learning'
  | 'craft-making'
  | 'screen-stage'
  | 'community-play'

export type CategoryDefinition = {
  id: CategoryId
  label: string
}

export type InterestDefinition = {
  tag: string
  category: CategoryId
}

export const CATEGORIES: CategoryDefinition[] = [
  { id: 'arts-culture', label: 'Arts & Culture' },
  { id: 'music-nightlife', label: 'Music & Nightlife' },
  { id: 'food-drink', label: 'Food & Drink' },
  { id: 'outdoors-adventure', label: 'Outdoors & Adventure' },
  { id: 'mind-body', label: 'Mind & Body' },
  { id: 'ideas-learning', label: 'Ideas & Learning' },
  { id: 'craft-making', label: 'Craft & Making' },
  { id: 'screen-stage', label: 'Screen & Stage' },
  { id: 'community-play', label: 'Community & Play' },
]

/**
 * The full interest taxonomy shown during onboarding, grouped by category.
 * This is the source of truth for interest tags — Serendipity-Algorithm
 * imports it and layers matching keywords on top; nothing else should
 * maintain a second copy of this list.
 */
export const INTERESTS: InterestDefinition[] = [
  // Arts & Culture
  { tag: 'Pottery', category: 'arts-culture' },
  { tag: 'Painting & Drawing', category: 'arts-culture' },
  { tag: 'Photography', category: 'arts-culture' },
  { tag: 'Museums & Galleries', category: 'arts-culture' },
  { tag: 'Sculpture', category: 'arts-culture' },
  { tag: 'Theatre', category: 'arts-culture' },
  { tag: 'Design & Architecture', category: 'arts-culture' },

  // Music & Nightlife
  { tag: 'Live Music', category: 'music-nightlife' },
  { tag: 'Concerts', category: 'music-nightlife' },
  { tag: 'DJ Sets & Dance Parties', category: 'music-nightlife' },
  { tag: 'Karaoke', category: 'music-nightlife' },
  { tag: 'Jazz & Blues', category: 'music-nightlife' },
  { tag: 'Nightlife', category: 'music-nightlife' },

  // Food & Drink
  { tag: 'Cooking', category: 'food-drink' },
  { tag: 'Wine Tasting', category: 'food-drink' },
  { tag: 'Craft Beer', category: 'food-drink' },
  { tag: 'Coffee Culture', category: 'food-drink' },
  { tag: 'Supper Clubs', category: 'food-drink' },
  { tag: 'Farmers Markets', category: 'food-drink' },

  // Outdoors & Adventure
  { tag: 'Hiking', category: 'outdoors-adventure' },
  { tag: 'Climbing', category: 'outdoors-adventure' },
  { tag: 'Foraging', category: 'outdoors-adventure' },
  { tag: 'Cycling', category: 'outdoors-adventure' },
  { tag: 'Camping', category: 'outdoors-adventure' },
  { tag: 'Astronomy', category: 'outdoors-adventure' },

  // Mind & Body
  { tag: 'Yoga', category: 'mind-body' },
  { tag: 'Meditation', category: 'mind-body' },
  { tag: 'Dance', category: 'mind-body' },
  { tag: 'Martial Arts', category: 'mind-body' },
  { tag: 'Running Clubs', category: 'mind-body' },
  { tag: 'Breathwork', category: 'mind-body' },

  // Ideas & Learning
  { tag: 'Philosophy', category: 'ideas-learning' },
  { tag: 'Creative Writing', category: 'ideas-learning' },
  { tag: 'Book Clubs', category: 'ideas-learning' },
  { tag: 'Science & Tech Talks', category: 'ideas-learning' },
  { tag: 'Language Exchange', category: 'ideas-learning' },

  // Craft & Making
  { tag: 'Woodworking', category: 'craft-making' },
  { tag: 'Ceramics', category: 'craft-making' },
  { tag: 'Textiles & Sewing', category: 'craft-making' },
  { tag: 'Jewelry Making', category: 'craft-making' },
  { tag: 'DIY Workshops', category: 'craft-making' },

  // Screen & Stage
  { tag: 'Film', category: 'screen-stage' },
  { tag: 'Comedy', category: 'screen-stage' },
  { tag: 'Storytelling', category: 'screen-stage' },
  { tag: 'Improv', category: 'screen-stage' },

  // Community & Play
  { tag: 'Trivia Nights', category: 'community-play' },
  { tag: 'Board Games', category: 'community-play' },
  { tag: 'Volunteering', category: 'community-play' },
  { tag: 'Family-Friendly', category: 'community-play' },
  { tag: 'Networking', category: 'community-play' },
  { tag: 'Sports & Rec', category: 'community-play' },
]

/** Flat list of every interest tag, in taxonomy order. Kept for backward compatibility. */
export const INTEREST_TAGS: string[] = INTERESTS.map((i) => i.tag)

/** Interests grouped by category, in display order — what the onboarding UI renders. */
export function interestsByCategory(): { category: CategoryDefinition; interests: InterestDefinition[] }[] {
  return CATEGORIES.map((category) => ({
    category,
    interests: INTERESTS.filter((i) => i.category === category.id),
  }))
}

export const LANE_LABELS: Record<string, string> = {
  passion: 'Passion',
  growth: 'Growth',
  surprise: 'Surprise',
}

export const LANE_COLORS: Record<string, string> = {
  passion: 'bg-coral/18 text-cream border-coral/25',
  growth: 'bg-sage/18 text-cream border-sage/25',
  surprise: 'bg-sky/18 text-cream border-sky/25',
}

export const LANE_DOT_COLORS: Record<string, string> = {
  passion: 'bg-terracotta',
  growth: 'bg-teal',
  surprise: 'bg-cobalt',
}
