export interface Education {
  degree: string
  institution: string
  year: string
}

export interface Experience {
  position: string
  company: string
  duration: string
}

export interface ProfileDocument {
  name: string
  type: string
  size: string
}

export interface ProfileData {
  name: string
  email: string
  phone?: string
  address?: string
  bio?: string
  avatar?: string
  initials?: string
  position?: string
  department?: string
  joinDate?: string
  education: Education[]
  experience: Experience[]
  skills: string[]
  documents: ProfileDocument[]
}

export interface ProfileFormData {
  name: string
  email: string
  phone: string
  address: string
  bio: string
}
