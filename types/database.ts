export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          name: string | null;
          phone: string | null;
          address: Json | null;
          role: "customer" | "admin";
          created_at: string;
        };
        Insert: {
          id: string;
          email: string;
          name?: string | null;
          phone?: string | null;
          address?: Json | null;
          role?: "customer" | "admin";
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string | null;
          phone?: string | null;
          address?: Json | null;
          role?: "customer" | "admin";
          created_at?: string;
        };
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          price: number;
          sale_price: number | null;
          category: string;
          images: Json;
          sizes: Json;
          colors: Json;
          stock: number;
          is_featured: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          price: number;
          sale_price?: number | null;
          category: string;
          images?: Json;
          sizes?: Json;
          colors?: Json;
          stock?: number;
          is_featured?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          price?: number;
          sale_price?: number | null;
          category?: string;
          images?: Json;
          sizes?: Json;
          colors?: Json;
          stock?: number;
          is_featured?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      orders: {
        Row: {
          id: string;
          user_id: string | null;
          items: Json;
          total: number;
          status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
          payment_method: "cod" | "sslcommerz";
          address: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          items: Json;
          total: number;
          status?: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
          payment_method: "cod" | "sslcommerz";
          address: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          items?: Json;
          total?: number;
          status?: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
          payment_method?: "cod" | "sslcommerz";
          address?: Json;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "orders_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["id"];
          }
        ];
      };
      cart: {
        Row: {
          id: string;
          user_id: string | null;
          session_id: string | null;
          items: Json;
          updated_at: string;
          recovery_email_sent_at: string | null;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          session_id?: string | null;
          items?: Json;
          updated_at?: string;
          recovery_email_sent_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          session_id?: string | null;
          items?: Json;
          updated_at?: string;
          recovery_email_sent_at?: string | null;
        };
        Relationships: [];
      };
      wishlist: {
        Row: {
          id: string;
          user_id: string;
          product_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          product_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          product_id?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      reviews: {
        Row: {
          id: string;
          user_id: string;
          product_id: string;
          rating: number;
          comment: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          product_id: string;
          rating: number;
          comment?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          product_id?: string;
          rating?: number;
          comment?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      viewed_products: {
        Row: {
          id: string;
          user_id: string | null;
          session_id: string | null;
          product_id: string;
          viewed_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          session_id?: string | null;
          product_id: string;
          viewed_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          session_id?: string | null;
          product_id?: string;
          viewed_at?: string;
        };
        Relationships: [];
      };
      site_content: {
        Row: {
          key: string;
          value: Json;
          updated_at: string;
        };
        Insert: {
          key: string;
          value: Json;
          updated_at?: string;
        };
        Update: {
          key?: string;
          value?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
      site_settings: {
        Row: {
          category: string;
          settings: Json;
          updated_at: string;
        };
        Insert: {
          category: string;
          settings?: Json;
          updated_at?: string;
        };
        Update: {
          category?: string;
          settings?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

// ─── Convenience row aliases ──────────────────────────────────────────────────
export type UserRow = Database["public"]["Tables"]["users"]["Row"];
export type ProductRow = Database["public"]["Tables"]["products"]["Row"];
export type OrderRow = Database["public"]["Tables"]["orders"]["Row"];
export type CartRow = Database["public"]["Tables"]["cart"]["Row"];
export type WishlistRow = Database["public"]["Tables"]["wishlist"]["Row"];
export type ReviewRow = Database["public"]["Tables"]["reviews"]["Row"];
export type ViewedProductRow = Database["public"]["Tables"]["viewed_products"]["Row"];

// ─── JSONB shape helpers ──────────────────────────────────────────────────────
export interface CartItem {
  product_id: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
  image: string;
}

export interface ShippingAddress {
  full_name: string;
  phone: string;
  street: string;
  city: string;
  district: string;
  postal_code: string;
}
