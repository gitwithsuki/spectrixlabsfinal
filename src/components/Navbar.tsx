import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import AccountButton from './AccountButton';
import ThemeToggle from './ThemeToggle';
import { TEAM, CONTACT_EMAIL, INSTITUTION, EVENT } from '@/data/site';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Analog', href: '/analog/' },
  { label: 'Digital', href: '/digital/' },
  { label: 'Mini Project', href: '#mini-project' },
  ...(TEAM.length > 0 ? [{ label: 'Developers', href: '#developers' }] : []),
  ...(CONTACT_EMAIL || INSTITUTION || EVENT ? [{ label: 'Contact', href: '#contact' }] : []),
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-midnight-900/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        <a href="#home" className="flex items-center gap-2 group" aria-label="SPECTRIX home">
          <Logo className="h-9 w-auto transition-transform duration-300 group-hover:scale-110" />
          <span className="font-display text-xl font-bold tracking-wide text-white">
            SPECTRI<span className="text-volt-400">X</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle className="ml-2" />
          <AccountButton />
          <a
            href="#labs"
            className="ml-3 px-5 py-2 rounded-lg text-sm font-semibold text-midnight-950 bg-volt-400 hover:bg-volt-300 hover:shadow-glow-cyan transition-all duration-300"
          >
            Enter Lab
          </a>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden bg-midnight-900/95 backdrop-blur-xl border-b border-white/10 px-4 pb-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <AccountButton block onClick={() => setOpen(false)} />
          <a
            href="#labs"
            onClick={() => setOpen(false)}
            className="block mt-2 px-4 py-3 rounded-lg text-center text-sm font-semibold text-midnight-950 bg-volt-400 hover:bg-volt-300"
          >
            Enter Lab
          </a>
        </div>
      )}
    </header>
  );
}
