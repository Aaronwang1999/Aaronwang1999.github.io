import Link from 'next/link';

export function ConceptBar({ current }: { current: 'institutional' | 'minimal' }) {
  return (
    <aside className="concept-bar" aria-label="Design concepts">
      <Link href="/">Current</Link>
      <Link
        className={current === 'institutional' ? 'is-current' : ''}
        href="/concepts/institutional"
      >
        Institutional
      </Link>
      <Link
        className={current === 'minimal' ? 'is-current' : ''}
        href="/concepts/minimal"
      >
        Minimal
      </Link>
    </aside>
  );
}
