import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';

export default function NotFound() {
  return (
    <main>
      <SiteHeader />
      <section className="not-found shell">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>The page may have moved, or the address may be incomplete.</p>
        <Link className="button button-primary" href="/">
          Return home
        </Link>
      </section>
    </main>
  );
}
