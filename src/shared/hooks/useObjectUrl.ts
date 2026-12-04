import { useEffect, useState } from 'react';

/** Creates an object URL for a Blob and revokes it on blob change / unmount. */
export function useObjectUrl(blob: Blob | undefined): string | null {
  const [url, setUrl] = useState<string | null>(null);

  // Creating/revoking a Blob URL is an external-resource lifecycle (not
  // derivable state), so create+cleanup must be paired inside one effect to
  // survive StrictMode's dev-only double-invoke — a prior create-in-useMemo +
  // revoke-in-effect-cleanup split left the URL revoked with nothing to
  // recreate it, causing intermittent "not found" image loads.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!blob) {
      setUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(blob);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [blob]);
  /* eslint-enable react-hooks/set-state-in-effect */

  return url;
}
