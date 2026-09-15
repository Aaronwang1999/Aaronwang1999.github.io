import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ConceptBar } from '@/components/concept-bar';
import { featuredResearch } from '@/data/research';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Minimal design concept',
  description: 'A minimal academic website concept for Weizhe Wang.',
};

export default function MinimalConceptPage() {
  return (
    <main className="minimal-concept">
      <ConceptBar current="minimal" />
      <header className="minimal-header">
        <div>
          <Link href="/concepts/minimal">Weizhe Wang</Link>
          <span>Economics, Innovation, Growth</span>
        </div>
        <nav aria-label="Concept navigation">
          <Link href="/research">Research</Link>
          <Link href="/resources">Resources</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </header>

      <section className="minimal-profile">
        <div className="minimal-portrait">
          <img src="/images/weizhe-wang.jpg" alt="Weizhe Wang on a university campus" />
          <div aria-hidden="true" />
        </div>
        <div className="minimal-intro">
          <p>
            Welcome. I am an economist at Cornell University. My research examines
            innovation, knowledge diffusion, firm dynamics, and economic growth.
          </p>
          <p>
            I combine administrative microdata, causal inference, and quantitative
            models to study how ideas move across firms and places.
          </p>
          <div className="minimal-links">
            <Link href="/research">Research</Link>
            <Link href="/resources">Notes</Link>
            <a href={`mailto:${site.emails.work}`}>Email</a>
            <a href={site.github}>GitHub</a>
          </div>
        </div>
      </section>

      <section className="minimal-work">
        <div className="minimal-work-heading">
          <p>Selected work</p>
          <Link href="/research">
            All research <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <div>
          {featuredResearch.map((paper, index) => (
            <article key={paper.slug}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h2>{paper.title}</h2>
              <p>{paper.authors.length ? `With ${paper.authors.join(', ')}` : 'Solo authored'}</p>
              <a href={paper.paperUrl ?? '/research'} aria-label={`Open ${paper.title}`}>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
