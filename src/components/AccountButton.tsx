import { useAccount } from '@/hooks/useAccount';

// "Sign in" / profile chip. Hidden until accounts are configured (public/spectrix-config.js).
export default function AccountButton({ onClick, block = false }: { onClick?: () => void; block?: boolean }) {
  const { configured, signedIn, name, avatarUrl } = useAccount();
  if (!configured) return null;
  const first = name.split(' ')[0];
  return (
    <a
      href="/profile.html"
      onClick={onClick}
      aria-label={signedIn ? 'My profile' : 'Sign in or create an account'}
      className={`inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition-colors hover:border-volt-400 hover:bg-volt-400/10 ${
        block ? 'mt-2 w-full justify-center py-3' : 'ml-2'
      }`}
    >
      {signedIn ? (
        <>
          <span className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-volt-400 via-violet-500 to-orange-400 text-[11px] font-bold text-midnight-950">
            {avatarUrl ? (
              <img src={avatarUrl} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
            ) : (
              (name.charAt(0) || 'U').toUpperCase()
            )}
          </span>
          <span className="max-w-[110px] truncate">{first}</span>
        </>
      ) : (
        'Sign in'
      )}
    </a>
  );
}
