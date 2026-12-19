import type { ReactNode } from 'react';

import { base, screenImage, screenSize } from '../site';

export type IconName = 'arrow' | 'arrow-up' | 'download' | 'people' | 'search' | 'check' | 'chat' | 'profile' | 'close' | 'menu' | 'spark' | 'plus';
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    'arrow-up': <path d="M5 19 19 5M5 5h14v14" />,
    download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />,
    people: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87" /><circle cx="9" cy="7" r="4" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chat: <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7A8.4 8.4 0 0 1 4 11.5a8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />,
    profile: <><rect x="4" y="2" width="16" height="20" rx="3" /><circle cx="12" cy="8" r="2.5" /><path d="M8 16a4 4 0 0 1 8 0m-7 3h6" /></>,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    plus: <path d="M5 12h14M12 5v14" />,
    spark: <path d="m12 3 2.7 6.3L21 12l-6.3 2.7L12 21l-2.7-6.3L3 12l6.3-2.7L12 3Z" />,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export function Brand({ label }: { label: string }) {
  return <a href="#" className="brand" aria-label={`Multition — ${label}`}><span className="brand-mark"><img src={`${base}multition-logo.svg`} alt="" width="33" height="27" /></span><span>Multition<span className="brand-dot">.</span></span></a>;
}

export function ExternalLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export function Phone({ screen, label, className = '', eager = false }: { screen: string; label: string; className?: string; eager?: boolean }) {
  return <div className={`phone ${className}`}><img src={screenImage(screen)} alt={label} {...screenSize} loading={eager ? 'eager' : 'lazy'} decoding="async" /></div>;
}
