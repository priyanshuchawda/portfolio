import { siteConfig } from '@/lib/site';

export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: 'Work', href: '/projects' },
  { label: 'Notes', href: '/writing' },
  { label: 'Lab', href: '/lab' },
  { label: 'Now', href: '/now' },
  { label: 'About', href: '/about' },
  { label: 'Résumé', href: '/resume' },
  { label: 'Contact', href: '/contact' },
];

export const footerNav: NavItem[] = [
  { label: 'About', href: '/about' },
  { label: 'Work', href: '/projects' },
  { label: 'Notes', href: '/writing' },
  { label: 'Lab', href: '/lab' },
  { label: 'Now', href: '/now' },
  { label: 'Résumé', href: '/resume' },
  { label: 'Contact', href: '/contact' },
];

export const externalNav = [
  {
    label: 'GitHub Profile',
    href: siteConfig.github,
    icon: 'external',
  },
  {
    label: 'LinkedIn Profile',
    href: siteConfig.linkedin,
    icon: 'external',
  },
] as const;
