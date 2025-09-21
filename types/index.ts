export interface Template {
  id: string
  name: string
  description: string
  imageUrl: string
  category: "modern" | "classic" | "sporty" | "elegant"
}

export interface TournamentData {
  // Basic Info
  tournamentName: string
  date: string
  location: string

  // Details
  registrationDeadline: string
  entryFee: string
  contactInfo: string

  // Additional
  prizes: string
  sponsors: string
  specialNotes: string
  logoUrl?: string
}

export interface GeneratedFlyer {
  id: string
  imageUrl: string
  templateId: string
  tournamentData: TournamentData
  createdAt: string
}
