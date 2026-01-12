import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { formatErrorMessage } from '@/lib/utils';

interface ValidationResult {
  isValid: boolean;
  apiData: {
    id: string;
    name: string;
    method: string;
    endpoint: string;
  } | null;
  error: string | null;
}

interface UseApiKeyValidationReturn {
  validateApiKey: (key: string) => Promise<ValidationResult>;
  loading: boolean;
}

export function useApiKeyValidation(): UseApiKeyValidationReturn {
  const [loading, setLoading] = useState(false);

  const validateApiKey = useCallback(async (key: string): Promise<ValidationResult> => {
    if (!key || key.trim() === '') {
      return {
        isValid: false,
        apiData: null,
        error: 'API key cannot be empty',
      };
    }

    setLoading(true);
    try {
      const { data, error: fetchError } = await supabase
        .from('apis')
        .select('id, name, method, endpoint')
        .eq('key', key.trim())
        .single();

      if (fetchError) {
        // If no rows found, it's an invalid key
        if (fetchError.code === 'PGRST116') {
          return {
            isValid: false,
            apiData: null,
            error: null,
          };
        }
        throw fetchError;
      }

      if (data) {
        return {
          isValid: true,
          apiData: {
            id: data.id,
            name: data.name,
            method: data.method,
            endpoint: data.endpoint,
          },
          error: null,
        };
      }

      return {
        isValid: false,
        apiData: null,
        error: null,
      };
    } catch (err) {
      console.error('Error validating API key:', err);
      return {
        isValid: false,
        apiData: null,
        error: formatErrorMessage(err) || 'Failed to validate API key',
      };
    } finally {
      setLoading(false);
    }
  }, []);

  return { validateApiKey, loading };
}
