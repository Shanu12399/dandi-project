import { useState, useCallback } from 'react';

interface UseCopyToClipboardReturn {
  copy: (text: string) => Promise<void>;
  showToast: boolean;
  hideToast: () => void;
}

export function useCopyToClipboard(toastDuration: number = 3000): UseCopyToClipboardReturn {
  const [showToast, setShowToast] = useState(false);

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setShowToast(true);
        setTimeout(() => {
          setShowToast(false);
        }, toastDuration);
      } catch (err) {
        console.error('Failed to copy:', err);
        throw new Error('Failed to copy to clipboard. Please try again.');
      }
    },
    [toastDuration]
  );

  const hideToast = useCallback(() => {
    setShowToast(false);
  }, []);

  return { copy, showToast, hideToast };
}
