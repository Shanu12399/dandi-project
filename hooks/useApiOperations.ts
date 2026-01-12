import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { ApiFormData } from '@/types';
import { generateApiKey, formatErrorMessage } from '@/lib/utils';

interface UseApiOperationsReturn {
  createApi: (data: ApiFormData) => Promise<void>;
  updateApi: (id: string, data: ApiFormData) => Promise<void>;
  deleteApi: (id: string) => Promise<void>;
  error: string | null;
}

export function useApiOperations(onSuccess?: () => void): UseApiOperationsReturn {
  const [error, setError] = useState<string | null>(null);

  const createApi = useCallback(
    async (data: ApiFormData) => {
      try {
        setError(null);
        const newKey = generateApiKey();

        const { error: insertError } = await supabase.from('apis').insert({
          name: data.name,
          method: data.method,
          endpoint: data.endpoint,
          description: data.description,
          usage: 0,
          key: newKey,
        });

        if (insertError) throw insertError;
        onSuccess?.();
      } catch (err) {
        console.error('Error creating API:', err);
        const errorMessage = formatErrorMessage(err) || 'Failed to create API';
        setError(errorMessage);
        throw new Error(errorMessage);
      }
    },
    [onSuccess]
  );

  const updateApi = useCallback(
    async (id: string, data: ApiFormData) => {
      try {
        setError(null);

        const { error: updateError } = await supabase
          .from('apis')
          .update({
            name: data.name,
            method: data.method,
            endpoint: data.endpoint,
            description: data.description,
          })
          .eq('id', id);

        if (updateError) throw updateError;
        onSuccess?.();
      } catch (err) {
        console.error('Error updating API:', err);
        const errorMessage = formatErrorMessage(err) || 'Failed to update API';
        setError(errorMessage);
        throw new Error(errorMessage);
      }
    },
    [onSuccess]
  );

  const deleteApi = useCallback(
    async (id: string) => {
      try {
        setError(null);

        const { error: deleteError } = await supabase.from('apis').delete().eq('id', id);

        if (deleteError) throw deleteError;
        onSuccess?.();
      } catch (err) {
        console.error('Error deleting API:', err);
        const errorMessage = formatErrorMessage(err) || 'Failed to delete API';
        setError(errorMessage);
        throw new Error(errorMessage);
      }
    },
    [onSuccess]
  );

  return { createApi, updateApi, deleteApi, error };
}
