import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p>© 2026 Priyanshu Chawda · Pune, India.</p>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/projects">Work</Link>
          <Link href="/research">Research</Link>
          <Link href="/writing">Writing</Link>
          <Link href="/lab">Lab</Link>
          <Link href="/now">Now</Link>
          <Link href="/about">About</Link>
          <Link href="/resume">Résumé</Link>
          <Link href="/contact">Contact</Link>
          <a
            href="https://github.com/priyanshuchawda"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
        </nav>
      </div>
    </footer>
  );
}
