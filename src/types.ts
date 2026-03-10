export interface Tutor {
  id: string
  firstName: string
  lastName: string
  country: string
  countryCode: string
  rating: number
  reviewCount: number
  pricePerLesson: number
  lessonMinutes: number
  badge?: 'Super Tutor' | 'Professional'
  languages: { name: string; level: string }[]
  tags: string[]
  bio: string
  studentsCount: number
  lessonsCount: number
  isPopular?: boolean
  recentBookings?: number
  avatarUrl?: string
}

export interface FiltersState {
  priceMin: number | null
  priceMax: number | null
  country: string
  available: string
  sort: string
}
