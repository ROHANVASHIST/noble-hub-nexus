export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      annotations: {
        Row: {
          color: string
          created_at: string
          id: string
          item_id: string
          item_type: string
          note: string | null
          selected_text: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          id?: string
          item_id: string
          item_type?: string
          note?: string | null
          selected_text: string
          user_id: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          item_id?: string
          item_type?: string
          note?: string | null
          selected_text?: string
          user_id?: string
        }
        Relationships: []
      }
      bookmarks: {
        Row: {
          created_at: string
          id: string
          item_id: string
          item_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          item_id: string
          item_type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          item_id?: string
          item_type?: string
          user_id?: string
        }
        Relationships: []
      }
      laureates: {
        Row: {
          biography: string | null
          birth_year: number
          category: Database["public"]["Enums"]["nobel_category"]
          created_at: string
          death_year: number | null
          first_name: string
          id: string
          institution: string
          last_name: string
          motivation: string
          nationality: string
          photo: string | null
          year: number
        }
        ComputedFields: never
        Insert: {
          biography?: string | null
          birth_year: number
          category: Database["public"]["Enums"]["nobel_category"]
          created_at?: string
          death_year?: number | null
          first_name: string
          id?: string
          institution?: string
          last_name: string
          motivation: string
          nationality: string
          photo?: string | null
          year: number
        }
        Update: {
          biography?: string | null
          birth_year?: number
          category?: Database["public"]["Enums"]["nobel_category"]
          created_at?: string
          death_year?: number | null
          first_name?: string
          id?: string
          institution?: string
          last_name?: string
          motivation?: string
          nationality?: string
          photo?: string | null
          year?: number
        }
        Relationships: []
      }
      lectures: {
        Row: {
          category: Database["public"]["Enums"]["nobel_category"]
          created_at: string
          description: string | null
          duration: string
          id: string
          speaker_name: string
          thumbnail: string | null
          title: string
          views: number
          year: number
        }
        ComputedFields: never
        Insert: {
          category: Database["public"]["Enums"]["nobel_category"]
          created_at?: string
          description?: string | null
          duration?: string
          id?: string
          speaker_name: string
          thumbnail?: string | null
          title: string
          views?: number
          year: number
        }
        Update: {
          category?: Database["public"]["Enums"]["nobel_category"]
          created_at?: string
          description?: string | null
          duration?: string
          id?: string
          speaker_name?: string
          thumbnail?: string | null
          title?: string
          views?: number
          year?: number
        }
        Relationships: []
      }
      mentor_chat_history: {
        Row: {
          created_at: string
          id: string
          mentor_name: string
          messages: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          mentor_name: string
          messages?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          mentor_name?: string
          messages?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          is_read: boolean
          link: string | null
          message: string
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_read?: boolean
          link?: string | null
          message: string
          title: string
          type?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_read?: boolean
          link?: string | null
          message?: string
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          display_name: string | null
          email: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      reminders: {
        Row: {
          created_at: string
          description: string | null
          due_date: string
          id: string
          is_completed: boolean
          priority: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          due_date: string
          id?: string
          is_completed?: boolean
          priority?: string
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          due_date?: string
          id?: string
          is_completed?: boolean
          priority?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      research_alerts: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          last_checked_at: string | null
          seen_ids: string[]
          sources: string[]
          topic: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          last_checked_at?: string | null
          seen_ids?: string[]
          sources?: string[]
          topic: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          last_checked_at?: string | null
          seen_ids?: string[]
          sources?: string[]
          topic?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      research_papers: {
        Row: {
          abstract: string | null
          authors: string[]
          category: Database["public"]["Enums"]["nobel_category"]
          citations: number
          created_at: string
          doi: string | null
          id: string
          journal: string | null
          title: string
          year: number
        }
        ComputedFields: never
        Insert: {
          abstract?: string | null
          authors?: string[]
          category: Database["public"]["Enums"]["nobel_category"]
          citations?: number
          created_at?: string
          doi?: string | null
          id?: string
          journal?: string | null
          title: string
          year: number
        }
        Update: {
          abstract?: string | null
          authors?: string[]
          category?: Database["public"]["Enums"]["nobel_category"]
          citations?: number
          created_at?: string
          doi?: string | null
          id?: string
          journal?: string | null
          title?: string
          year?: number
        }
        Relationships: []
      }
      research_projects: {
        Row: {
          created_at: string
          discovery: string | null
          id: string
          name: string
          progress: number
          status: string
          topic: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          discovery?: string | null
          id?: string
          name: string
          progress?: number
          status?: string
          topic?: string
          user_id: string
        }
        Update: {
          created_at?: string
          discovery?: string | null
          id?: string
          name?: string
          progress?: number
          status?: string
          topic?: string
          user_id?: string
        }
        Relationships: []
      }
      saved_papers: {
        Row: {
          abstract: string | null
          ai_summary: string | null
          authors: string[]
          citations: number | null
          created_at: string
          doi: string | null
          external_id: string
          id: string
          last_read_page: number
          notes: string
          pdf_url: string | null
          reading_progress: number
          source: string
          status: string
          tags: string[]
          title: string
          updated_at: string
          url: string
          user_id: string
          venue: string | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          abstract?: string | null
          ai_summary?: string | null
          authors?: string[]
          citations?: number | null
          created_at?: string
          doi?: string | null
          external_id: string
          id?: string
          last_read_page?: number
          notes?: string
          pdf_url?: string | null
          reading_progress?: number
          source?: string
          status?: string
          tags?: string[]
          title: string
          updated_at?: string
          url?: string
          user_id: string
          venue?: string | null
          year?: number | null
        }
        Update: {
          abstract?: string | null
          ai_summary?: string | null
          authors?: string[]
          citations?: number | null
          created_at?: string
          doi?: string | null
          external_id?: string
          id?: string
          last_read_page?: number
          notes?: string
          pdf_url?: string | null
          reading_progress?: number
          source?: string
          status?: string
          tags?: string[]
          title?: string
          updated_at?: string
          url?: string
          user_id?: string
          venue?: string | null
          year?: number | null
        }
        Relationships: []
      }
      scholar_notes: {
        Row: {
          content: string
          created_at: string
          id: string
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          id?: string
          title: string
          type?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      scratchpad: {
        Row: {
          color: string
          content: string
          created_at: string
          id: string
          pinned: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          content?: string
          created_at?: string
          id?: string
          pinned?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          color?: string
          content?: string
          created_at?: string
          id?: string
          pinned?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      study_room_members: {
        Row: {
          id: string
          joined_at: string
          room_name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          joined_at?: string
          room_name: string
          user_id: string
        }
        Update: {
          id?: string
          joined_at?: string
          room_name?: string
          user_id?: string
        }
        Relationships: []
      }
      study_room_messages: {
        Row: {
          created_at: string
          display_name: string
          id: string
          message: string
          room_name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string
          id?: string
          message: string
          room_name: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string
          id?: string
          message?: string
          room_name?: string
          user_id?: string
        }
        Relationships: []
      }
      user_activity: {
        Row: {
          action: string
          created_at: string
          id: string
          item_id: string | null
          item_type: string | null
          metadata: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          item_id?: string | null
          item_type?: string | null
          metadata?: Json | null
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          item_id?: string | null
          item_type?: string | null
          metadata?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      user_trackers: {
        Row: {
          created_at: string
          entries: NonNullable<Json>
          id: string
          tracker_name: string
          tracker_type: string
          unit: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entries?: NonNullable<Json>
          id?: string
          tracker_name: string
          tracker_type?: string
          unit?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          entries?: NonNullable<Json>
          id?: string
          tracker_name?: string
          tracker_type?: string
          unit?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      nobel_category:
        | "Physics"
        | "Chemistry"
        | "Medicine"
        | "Literature"
        | "Peace"
        | "Economics"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      nobel_category: [
        "Physics",
        "Chemistry",
        "Medicine",
        "Literature",
        "Peace",
        "Economics",
      ],
    },
  },
} as const
