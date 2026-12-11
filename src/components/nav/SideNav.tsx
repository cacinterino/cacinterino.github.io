import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface NavItem {
  href: string;
  label: string;
  thumbnail: string;
}

const ITEMS: NavItem[] = [
  { href: '/', label: 'Home', thumbnail: 'CI' },
  { href: '/about', label: 'About', thumbnail: 'CA' },
  { href: '/projects', label: 'Projects', thumbnail: 'BK' },
  { href: '/skills', label: 'Skills', thumbnail: 'SK' },
  { href: '/contact', label: 'Contact', thumbnail: 'CT' },
  { href: '/resume', label: 'Resume', thumbnail: 'CV' },
];

export default function SideNav({ className = '' }: { className?: string }) {
  const [active, setActive] = useState<string>('/');
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setActive(window.location.pathname || '/');
    update();
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return active === '/';
    return active === href || active.startsWith(`${href}/`);
  };

  return (
    <nav
      aria-label="Side navigation"
      className={`fixed left-0 top-0 h-screen w-72 border-r border-border bg-surface/95 backdrop-blur-md z-40 flex flex-col ${className}`}
    >
      {/* Brand */}
      <div className="px-6 py-8 flex items-center gap-2">
        <span className="text-2xl font-bold text-text-primary tracking-tight">
          CI<span className="text-primary">.</span>
        </span>
        <span className="text-xs font-semibold text-text-muted uppercase tracking-widest hidden sm:inline">
          Carl
        </span>
      </div>

      <div className="flex-1 flex flex-col pt-2 pb-6 px-2 gap-1 overflow-y-auto">
        {ITEMS.map((item) => {
          const activeItem = isActive(item.href);
          return (
            <motion.li
              key={item.href}
              layout
              className="relative group overflow-hidden rounded-xl cursor-pointer select-none"
              whileHover={{ scale: [1, 1.02, 1] }}
              onMouseEnter={() => setHovered(item.href)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* SS5: hover slide overlay — bottom-to-top on hover, top-to-bottom on leave */}
              <motion.div
                style={{ y: '100%' }}
                whileHover={{ y: 0 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="absolute inset-0 bg-primary/10 rounded-xl"
              />
              <a
                href={item.href}
                className="relative z-10 flex items-center gap-3 px-4 py-3 whitespace-nowrap transition-colors block"
                style={{
                  color: activeItem
                    ? 'var(--color-text-primary)'
                    : 'var(--color-text-secondary)',
                  backgroundColor: activeItem
                    ? 'var(--color-surface-alt)'
                    : 'transparent',
                  borderLeft: activeItem ? '3px solid var(--color-primary)' : 'none',
                }}
              >
                {/* Picture / thumbnail */}
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 shrink-0 transition-transform group-hover:scale-110 ${
                    activeItem
                      ? 'bg-primary text-white'
                      : 'bg-surface border border-border text-text-muted'
                  }`}
                >
                  {item.thumbnail}
                </div>
                <span
                  className={`text-sm font-medium ${
                    activeItem ? 'font-bold' : 'font-normal'
                  } hidden sm:block`}
                >
                  {item.label}
                </span>
              </a>
            </motion.li>
          );
        })}
      </div>

      <div className="p-4 border-t border-border">
        <p className="text-xs text-text-muted leading-relaxed px-2">
          Carl Andre Interino · Full Stack Developer
        </p>
      </div>
    </nav>
  );
}
