import { Api, SupabaseApi } from '@/types';
import { METHOD_COLORS } from './constants';

/**
 * Generates a random API key
 */
export function generateApiKey(): string {
  return `api-${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
}

/**
 * Transforms Supabase API data to component format
 */
export function transformApi(api: SupabaseApi): Api {
  return {
    id: api.id,
    name: api.name,
    method: api.method,
    endpoint: api.endpoint,
    description: api.description || '',
    createdAt: api.created_at,
    updatedAt: api.updated_at,
    usage: api.usage || 0,
    key: api.key || '',
  };
}

/**
 * Masks an API key for display
 */
export function maskApiKey(key: string | undefined): string {
  if (!key || key.length <= 4) {
    return 'api-******************';
  }
  const prefix = key.substring(0, 4);
  return `${prefix}******************`;
}

/**
 * Gets the CSS class for a method badge
 */
export function getMethodBadgeClass(method: string): string {
  return METHOD_COLORS[method as keyof typeof METHOD_COLORS] || METHOD_COLORS.GET;
}

/**
 * Formats error message for display
 */
export function formatErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  try {
    return JSON.stringify(error);
  } catch {
    return 'An unknown error occurred';
  }
}
