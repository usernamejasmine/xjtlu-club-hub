export type CategoryId = 'creative' | 'sports' | 'technology' | 'music' | 'culture'

export interface Category {
  id: CategoryId
  name: string
  description: string
  image: string
}

export interface Session {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'
  start: string
  end: string
  activity: string
}

export interface Club {
  id: string
  name: string
  category: CategoryId
  image: string
  keywords: string[]
  summary: string
  description: string
  about: { purpose: string; members: string; interests: string; offer: string }
  memberCount: number
  leader: { name: string; role: string; bio: string }
  activities: { title: string; type: string; text: string }[]
  schedule: Session[]
  location: { venue: string; description: string; address: string }
  membershipRequirements: {
    whoCanJoin: string
    requirements: string[]
    attendance: string
    beginner: string
  }
  membershipFee: { membership: string; additional: string; isFree: boolean }
  participationRules: string[]
  wechatGroup: { name: string; purpose: string; instructions: string }
  founderContact: { wechatId: string; note: string }
  joinSteps: string[]
}

export interface ClubEvent {
  id: string
  clubId: string
  name: string
  image: string
  date: string // YYYY-MM-DD
  start: string
  end: string
  location: string
  summary: string
  details: string
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  text: string
  clubIds?: string[]
}

export interface AssistantReply {
  text: string
  clubIds: string[]
}
