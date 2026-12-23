import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { navLinks } from '../../data/content.js';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `relative text-[12px] font-medium tracking-[0.16em] uppercase transition-colors ${
      isActive ? 'text-ember-400' : 'text-cream-200 hover:text-cream-50'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-cream-50/10 bg-plum-950/75 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="group flex items-baseline gap-1" onClick={() => setOpen(false)}>
          <span className="font-display text-2xl font-semibold tracking-tight">
            F<span className="text-ember-400">8</span>
          </span>
          <span className="hidden text-[10px] font-semibold tracking-[0.3em] text-cream-400 uppercase lg:inline">
            Media &amp; Events
          </span>
        </Link>

        <ul className="hidden items-center gap-7 xl:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <NavLink to={link.href} className={linkClass} end={link.href === '/'}>
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            <Link
              to="/media-arts#collection"
              aria-label="Media Arts store"
              title="Media Arts store"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-50/20 text-cream-200 transition-colors hover:border-ember-400 hover:text-ember-300"
            >
              <ShoppingBag size={15} strokeWidth={1.8} />
            </Link>
          </li>
        </ul>

        <button
          className="flex h-10 w-10 items-center justify-center xl:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-cream-50/10 bg-plum-950/95 backdrop-blur-xl xl:hidden"
          >
            <ul className="flex flex-col px-6 py-4">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <NavLink
                    to={link.href}
                    end={link.href === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block py-3 font-display text-2xl ${
                        isActive ? 'text-ember-400' : 'text-cream-50'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.li>
              ))}
              <li>
                <Link
                  to="/media-arts"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 py-3 text-[12px] font-semibold tracking-[0.2em] text-cream-400 uppercase"
                >
                  <ShoppingBag size={15} /> Media Arts store
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
