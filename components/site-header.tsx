import Link from 'next/link';

const nav = [
  { href: '/research', label: 'Research' },
  { href: '/resources', label: 'Resources' },
  { href: '/personal', label: 'Personal' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Weizhe Wang home">
        <span className="wordmark-mark" aria-hidden="true">
          <span className="wordmark-w wordmark-w-first">W</span>
          <span className="wordmark-w wordmark-w-second">W</span>
        </span>
        <span className="wordmark-name">
          <span>Weizhe</span>
          <em>Wang</em>
        </span>
      </Link>
      <nav aria-label="Primary navigation">
        {nav.map((item) => (
          <Link href={item.href} key={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
