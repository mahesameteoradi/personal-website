export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      personal_info: {
        Row: {
          id: string
          name: string
          name_short: string
          role: string
          tagline: string
          bio: string[]
          location: string
          email: string
          resume_url: string | null
          avatar_url: string | null
          avatar_position: string | null
          available_for_work: boolean
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          name_short: string
          role: string
          tagline: string
          bio: string[]
          location: string
          email: string
          resume_url?: string | null
          avatar_url?: string | null
          avatar_position?: string | null
          available_for_work?: boolean
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          name_short?: string
          role?: string
          tagline?: string
          bio?: string[]
          location?: string
          email?: string
          resume_url?: string | null
          avatar_url?: string | null
          avatar_position?: string | null
          available_for_work?: boolean
          updated_at?: string
        }
      }
      skills: {
        Row: {
          id: string
          name: string
          icon: string
          category: string
          level: number
          order_index: number
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          icon: string
          category: string
          level: number
          order_index?: number
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          icon?: string
          category?: string
          level?: number
          order_index?: number
          created_at?: string
        }
      }
      experiences: {
        Row: {
          id: string
          type: string
          title: string
          company: string
          location: string
          period: string
          description: string[]
          tags: string[]
          order_index: number
          created_at: string
        }
        Insert: {
          id?: string
          type: string
          title: string
          company: string
          location: string
          period: string
          description: string[]
          tags: string[]
          order_index?: number
          created_at?: string
        }
        Update: {
          id?: string
          type?: string
          title?: string
          company?: string
          location?: string
          period?: string
          description?: string[]
          tags?: string[]
          order_index?: number
          created_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          title: string
          description: string
          tags: string[]
          live_url: string | null
          github_url: string | null
          featured: boolean
          gradient: string
          order_index: number
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          tags: string[]
          live_url?: string | null
          github_url?: string | null
          featured?: boolean
          gradient: string
          order_index?: number
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          tags?: string[]
          live_url?: string | null
          github_url?: string | null
          featured?: boolean
          gradient?: string
          order_index?: number
          created_at?: string
        }
      }
      social_links: {
        Row: {
          id: string
          name: string
          url: string
          icon: string
          order_index: number
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          url: string
          icon: string
          order_index?: number
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          url?: string
          icon?: string
          order_index?: number
          created_at?: string
        }
      }
      stats: {
        Row: {
          id: string
          label: string
          value: string
          order_index: number
          created_at: string
        }
        Insert: {
          id?: string
          label: string
          value: string
          order_index?: number
          created_at?: string
        }
        Update: {
          id?: string
          label?: string
          value?: string
          order_index?: number
          created_at?: string
        }
      }
      hobbies: {
        Row: {
          id: string
          title: string
          description: string
          photo_url: string
          photo_position: string | null
          date_taken: string | null
          order_index: number
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          photo_url: string
          photo_position?: string | null
          date_taken?: string | null
          order_index?: number
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          photo_url?: string
          photo_position?: string | null
          date_taken?: string | null
          order_index?: number
          created_at?: string
        }
      }
      activities: {
        Row: {
          id: string
          title: string
          description: string
          photo_url: string
          photo_position: string | null
          date_taken: string | null
          order_index: number
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          photo_url: string
          photo_position?: string | null
          date_taken?: string | null
          order_index?: number
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          photo_url?: string
          photo_position?: string | null
          date_taken?: string | null
          order_index?: number
          created_at?: string
        }
      }
      music: {
        Row: {
          id: string
          title: string
          artist: string
          audio_url: string
          cover_url: string | null
          order_index: number
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          artist: string
          audio_url: string
          cover_url?: string | null
          order_index?: number
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          artist?: string
          audio_url?: string
          cover_url?: string | null
          order_index?: number
          created_at?: string
        }
      }
    }
  }
}
