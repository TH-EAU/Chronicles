import { useEffect, useMemo } from 'react';

/** Creates an object URL for a Blob, memoized on the blob reference, and revokes it on change/unmount. */
export function useObjectUrl(blob: Blob | undefined): string | null {
  const url = useMemo(() => (blob ? URL.createObjectURL(blob) : null), [blob]);

  useEffect(() => {
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [url]);

  return url;
}
