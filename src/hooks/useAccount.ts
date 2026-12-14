import { useEffect, useState } from 'react';

type CloudApi = {
  configured: boolean;
  user: { email?: string } | null;
  displayName: string;
  avatarUrl: string;
};

declare global {
  interface Window {
    SpectrixCloud?: CloudApi;
    SPECTRIX_CONFIGURED?: boolean;
  }
}

export type Account = { configured: boolean; signedIn: boolean; name: string; avatarUrl: string };

function read(): Account {
  const c = typeof window !== 'undefined' ? window.SpectrixCloud : undefined;
  return {
    configured: typeof window !== 'undefined' && !!window.SPECTRIX_CONFIGURED,
    signedIn: !!(c && c.user),
    name: c && c.user ? c.displayName : '',
    avatarUrl: c && c.user ? c.avatarUrl : '',
  };
}

// Reads the optional account state exposed by public/spectrix-cloud.js (see supabase/ + SETUP-ACCOUNTS.md).
export function useAccount(): Account {
  const [acc, setAcc] = useState<Account>(read);
  useEffect(() => {
    const update = () => setAcc(read());
    window.addEventListener('spectrix:config', update);
    window.addEventListener('spectrix:auth', update);
    update();
    return () => {
      window.removeEventListener('spectrix:config', update);
      window.removeEventListener('spectrix:auth', update);
    };
  }, []);
  return acc;
}
