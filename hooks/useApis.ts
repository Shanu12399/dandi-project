import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { Api, SupabaseApi } from '@/types';
import { transformApi, formatErrorMessage } from '@/lib/utils';

interface UseApisReturn {
  apis: Api[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useApis(): UseApisReturn {
  const [apis, setApis] = useState<Api[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchApis = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

      if (!supabaseUrl || !supabaseKey) {
        throw new Error(
          'Supabase is not configured. Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your .env.local file.'
        );
      }

      const { data, error: fetchError } = await supabase
        .from('apis')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) {
        console.error('Supabase error:', fetchError);
        throw new Error(fetchError.message || `Database error: ${JSON.stringify(fetchError)}`);
      }

      const transformedApis = (data || []).map((api: SupabaseApi) => transformApi(api));
      setApis(transformedApis);
    } catch (err) {
      console.error('Error fetching APIs:', err);
      const errorMessage = formatErrorMessage(err) || 'Failed to fetch APIs. Please check your Supabase configuration.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApis();
  }, [fetchApis]);

  return { apis, loading, error, refetch: fetchApis };
}
