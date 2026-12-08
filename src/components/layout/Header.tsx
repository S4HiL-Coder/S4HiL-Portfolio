
import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

import { portfolio } from '../../content/portfolio';
import { ResumeLink } from '../ui/ResumeLink';

import '../../styles/header.css';

const navigation = [
  { label: 'Index', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#capabilities' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener(
        'keydown',
        onKeyDown,
      );
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header__inner page-width">

        {/* S4HiL branding */}

        <a
          className="brand"
          href="#home"
          aria-label="S4HiL, return to top"
          onClick={() => setOpen(false)}
        >
          <span
            className="brand__mark"
            aria-hidden="true"
          >
            ✳
          </span>

          {portfolio.identity.brand}
        </a>

        {/* Mobile navigation toggle */}

        <button
          className="nav-toggle"
          type="button"
          ref={toggleRef}
          aria-controls="primary-navigation"
          aria-expanded={open}
          aria-label={
            open
              ? 'Close navigation'
              : 'Open navigation'
          }
          onClick={() =>
            setOpen((value) => !value)
          }
        >
          {open ? (
            <X
              aria-hidden="true"
              size={22}
            />
          ) : (
            <Menu
              aria-hidden="true"
              size={22}
            />
          )}
        </button>

        {/* Main navigation */}

        <nav
          id="primary-navigation"
          aria-label="Primary"
          className={`primary-nav ${
            open ? 'primary-nav--open' : ''
          }`}
        >
          <ul>
            {navigation.map((item, index) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                >
                  <span
                    className="nav-index"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="nav-label">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Résumé download */}

        <ResumeLink className="header-resume" />
      </div>
    </header>
  );
}
