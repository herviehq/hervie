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
      Condiciones: {
        Row: {
          id: number
          nombre: string
        }
        Insert: {
          id?: number
          nombre: string
        }
        Update: {
          id?: number
          nombre?: string
        }
        Relationships: []
      }
      CondicionesTienenCrits: {
        Row: {
          idCondicion: number
          idCrit: number
        }
        Insert: {
          idCondicion: number
          idCrit: number
        }
        Update: {
          idCondicion?: number
          idCrit?: number
        }
        Relationships: [
          {
            foreignKeyName: "CondicionesTienenCrits_idCondicion_fkey"
            columns: ["idCondicion"]
            isOneToOne: false
            referencedRelation: "Condiciones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "CondicionesTienenCrits_idCrit_fkey"
            columns: ["idCrit"]
            isOneToOne: false
            referencedRelation: "Crits"
            referencedColumns: ["id"]
          }
        ]
      }
      Crits: {
        Row: {
          id: number
          nombre: string
        }
        Insert: {
          id?: number
          nombre: string
        }
        Update: {
          id?: number
          nombre?: string
        }
        Relationships: []
      }
      Productos: {
        Row: {
          codigo: number
          fecha_creacion: string
          id: number
          marca: string
          nombre: string
        }
        Insert: {
          codigo: number
          fecha_creacion?: string
          id?: number
          marca: string
          nombre: string
        }
        Update: {
          codigo?: number
          fecha_creacion?: string
          id?: number
          marca?: string
          nombre?: string
        }
        Relationships: []
      }
      ProductosTienenCrits: {
        Row: {
          idCrit: number
          idProducto: number
        }
        Insert: {
          idCrit: number
          idProducto: number
        }
        Update: {
          idCrit?: number
          idProducto?: number
        }
        Relationships: [
          {
            foreignKeyName: "ProductosTienenCrits_idCrit_fkey"
            columns: ["idCrit"]
            isOneToOne: false
            referencedRelation: "Crits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ProductosTienenCrits_idProducto_fkey"
            columns: ["idProducto"]
            isOneToOne: false
            referencedRelation: "Productos"
            referencedColumns: ["id"]
          }
        ]
      }
      Usuarios: {
        Row: {
          email: string
          fecha_creacion: string
          hervieid: number
          id_condicion: number | null
          nombre: string | null
          uuid: string
        }
        Insert: {
          email: string
          fecha_creacion?: string
          hervieid?: number
          id_condicion?: number | null
          nombre?: string | null
          uuid: string
        }
        Update: {
          email?: string
          fecha_creacion?: string
          hervieid?: number
          id_condicion?: number | null
          nombre?: string | null
          uuid?: string
        }
        Relationships: [
          {
            foreignKeyName: "Usuarios_id_condicion_fkey"
            columns: ["id_condicion"]
            isOneToOne: false
            referencedRelation: "Condiciones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "Usuarios_uuid_fkey"
            columns: ["uuid"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_user_by_email: {
        Args: {
          email: string
        }
        Returns: {
          email: string
          fecha_creacion: string
          hervieid: number
          id_condicion: number | null
          nombre: string | null
          uuid: string
        }
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (Database["public"]["Tables"] & Database["public"]["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (Database["public"]["Tables"] &
      Database["public"]["Views"])
  ? (Database["public"]["Tables"] &
      Database["public"]["Views"])[PublicTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof Database["public"]["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof Database["public"]["Tables"]
  ? Database["public"]["Tables"][PublicTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof Database["public"]["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof Database["public"]["Tables"]
  ? Database["public"]["Tables"][PublicTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof Database["public"]["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof Database["public"]["Enums"]
  ? Database["public"]["Enums"][PublicEnumNameOrOptions]
  : never
