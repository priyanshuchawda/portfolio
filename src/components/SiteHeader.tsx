import Link from 'next/link';
import { ThemeSelect } from './ThemeSelect';
import { mainNav } from '@/data/navigation';

export function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="site-header-inner" aria-label="Main navigation">
        <Link href="/" className="wordmark" aria-label="Priyanshu Chawda home">
          priyanshu chawda<span className="wordmark-dot">.</span>
        </Link>
        <div className="nav-links">
          {mainNav.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <details className="mobile-menu">
          <summary>
            Menu <span aria-hidden="true">⌄</span>
          </summary>
          <div className="mobile-menu-panel">
            {mainNav.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href="/contact">Contact</Link>
          </div>
        </details>
        <ThemeSelect />
        <Link href="/contact" className="nav-contact">
          Contact
        </Link>
      </nav>
    </header>
  );
}
