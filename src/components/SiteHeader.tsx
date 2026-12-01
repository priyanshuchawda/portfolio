import Link from 'next/link';
import { ThemeSelect } from './ThemeSelect';

export function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="site-header-inner" aria-label="Main navigation">
        <Link href="/" className="wordmark" aria-label="Priyanshu Chawda home">
          priyanshu chawda<span className="wordmark-dot">.</span>
        </Link>
        <div className="nav-links">
          <Link href="/projects">Work</Link>
          <Link href="/lab">Lab</Link>
          <Link href="/writing">Notes</Link>
          <Link href="/about">About</Link>
          <Link href="/now">Now</Link>
          <Link href="/resume">Résumé</Link>
        </div>
        <details className="mobile-menu">
          <summary>
            Menu <span aria-hidden="true">⌄</span>
          </summary>
          <div className="mobile-menu-panel">
            <Link href="/projects">Work</Link>
            <Link href="/lab">Lab</Link>
            <Link href="/writing">Writing</Link>
            <Link href="/about">About</Link>
            <Link href="/now">Now</Link>
            <Link href="/resume">Résumé</Link>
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
