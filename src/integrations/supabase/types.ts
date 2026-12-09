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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      ai_trial_usage: {
        Row: {
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      custom_rules: {
        Row: {
          category: string | null
          created_at: string
          days_of_week: number[] | null
          end_hour: number | null
          id: string
          is_active: boolean
          max_price: number | null
          min_price: number | null
          name: string
          priority: number
          start_hour: number | null
          updated_at: string
          user_id: string
          verdict: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          days_of_week?: number[] | null
          end_hour?: number | null
          id?: string
          is_active?: boolean
          max_price?: number | null
          min_price?: number | null
          name: string
          priority?: number
          start_hour?: number | null
          updated_at?: string
          user_id: string
          verdict: string
        }
        Update: {
          category?: string | null
          created_at?: string
          days_of_week?: number[] | null
          end_hour?: number | null
          id?: string
          is_active?: boolean
          max_price?: number | null
          min_price?: number | null
          name?: string
          priority?: number
          start_hour?: number | null
          updated_at?: string
          user_id?: string
          verdict?: string
        }
        Relationships: []
      }
      digest_dismissals: {
        Row: {
          digest_id: string
          dismissed_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          digest_id: string
          dismissed_at?: string
          id?: string
          user_id: string
        }
        Update: {
          digest_id?: string
          dismissed_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "digest_dismissals_digest_id_fkey"
            columns: ["digest_id"]
            isOneToOne: false
            referencedRelation: "weekly_digests"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_decisions: {
        Row: {
          category: string | null
          contributed_amount: number
          created_at: string
          decision_dow: number | null
          decision_hour: number | null
          goal: string
          goal_id: string | null
          id: string
          income: number
          item: string
          overridden: boolean
          price: number
          reason: string
          savings: number
          tip: string
          user_id: string
          verdict: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          contributed_amount?: number
          created_at?: string
          decision_dow?: number | null
          decision_hour?: number | null
          goal?: string
          goal_id?: string | null
          id?: string
          income: number
          item: string
          overridden?: boolean
          price: number
          reason: string
          savings?: number
          tip: string
          user_id: string
          verdict: string
        }
        Update: {
          category?: string | null
          contributed_amount?: number
          created_at?: string
          decision_dow?: number | null
          decision_hour?: number | null
          goal?: string
          goal_id?: string | null
          id?: string
          income?: number
          item?: string
          overridden?: boolean
          price?: number
          reason?: string
          savings?: number
          tip?: string
          user_id?: string
          verdict?: string
        }
        Relationships: []
      }
      savings_goals: {
        Row: {
          created_at: string
          deadline: string | null
          goal_type: string
          id: string
          is_active: boolean
          name: string
          target_amount: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deadline?: string | null
          goal_type?: string
          id?: string
          is_active?: boolean
          name: string
          target_amount: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deadline?: string | null
          goal_type?: string
          id?: string
          is_active?: boolean
          name?: string
          target_amount?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_profiles: {
        Row: {
          archetype: string
          created_at: string
          emergency_fund_target: number | null
          hourly_wage: number | null
          quiz_completed_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archetype?: string
          created_at?: string
          emergency_fund_target?: number | null
          hourly_wage?: number | null
          quiz_completed_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          archetype?: string
          created_at?: string
          emergency_fund_target?: number | null
          hourly_wage?: number | null
          quiz_completed_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      weekly_digests: {
        Row: {
          category_breakdown: NonNullable<Json>
          created_at: string
          generated_at: string
          id: string
          insights: NonNullable<Json>
          user_id: string
          week_end: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          category_breakdown?: NonNullable<Json>
          created_at?: string
          generated_at?: string
          id?: string
          insights?: NonNullable<Json>
          user_id: string
          week_end: string
          week_start: string
        }
        Update: {
          category_breakdown?: NonNullable<Json>
          created_at?: string
          generated_at?: string
          id?: string
          insights?: NonNullable<Json>
          user_id?: string
          week_end?: string
          week_start?: string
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
      [_ in never]: never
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
    Enums: {},
  },
} as const
