export interface Api {
  id: string;
  name: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  endpoint: string;
  description: string;
  usage: number;
  key: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiFormData {
  name: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  endpoint: string;
  description: string;
}

export interface SupabaseApi {
  id: string;
  name: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  endpoint: string;
  description: string | null;
  usage: number;
  key: string;
  user_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface TooltipState {
  show: boolean;
  text: string;
  x: number;
  y: number;
}
