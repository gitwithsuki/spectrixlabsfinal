import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

type Props = { className?: string };

export default function ThemeToggle({ className = '' }: Props) {
  const { theme, toggle } = useTheme();
  const isLight = theme === 'light';
  const label = isLight ? 'Switch to night mode' : 'Switch to day mode';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-pressed={isLight}
      className={`theme-toggle inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-volt-400 hover:text-volt-300 ${className}`}
    >
      {isLight ? <Moon className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}
    </button>
  );
}
