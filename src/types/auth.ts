export interface Profile {
  id: string;
  business_id: string;
  full_name: string;
  role: string;
  created_at?: string;
}

export interface Business {
  id: string;
  name: string;
  created_at?: string;
}
