export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '17.1';
  };
  public: {
    Tables: {
      career_applications: {
        Row: {
          applicant_email: string;
          applicant_name: string;
          created_at: string;
          department: string;
          experience_summary: string | null;
          id: number;
          job_id: string;
          job_title: string;
          linkedin_or_portfolio_url: string;
          status: string;
        };
        Insert: {
          applicant_email: string;
          applicant_name: string;
          created_at?: string;
          department: string;
          experience_summary?: string | null;
          id?: never;
          job_id: string;
          job_title: string;
          linkedin_or_portfolio_url: string;
          status?: string;
        };
        Update: {
          applicant_email?: string;
          applicant_name?: string;
          created_at?: string;
          department?: string;
          experience_summary?: string | null;
          id?: never;
          job_id?: string;
          job_title?: string;
          linkedin_or_portfolio_url?: string;
          status?: string;
        };
        Relationships: [];
      };
      contact_inquiries: {
        Row: {
          area_of_interest: string;
          created_at: string;
          full_name: string;
          id: number;
          organization: string;
          requirements_message: string;
          role_title: string | null;
          source_page: string;
          status: string;
          work_email: string;
        };
        Insert: {
          area_of_interest: string;
          created_at?: string;
          full_name: string;
          id?: never;
          organization: string;
          requirements_message: string;
          role_title?: string | null;
          source_page?: string;
          status?: string;
          work_email: string;
        };
        Update: {
          area_of_interest?: string;
          created_at?: string;
          full_name?: string;
          id?: never;
          organization?: string;
          requirements_message?: string;
          role_title?: string | null;
          source_page?: string;
          status?: string;
          work_email?: string;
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
