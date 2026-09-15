import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import { ConceptBar } from '@/components/concept-bar';
import { featuredResearch } from '@/data/research';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Institutional design concept',
  description: 'An institutional academic website concept for Weizhe Wang.',
};

export default function InstitutionalConceptPage() {
  return (
    <main className="institutional-concept">
      <ConceptBar current="institutional" />
      <header className="institutional-header">
        <Link className="institutional-name" href="/concepts/institutional">
          Weizhe Wang
        </Link>
        <nav aria-label="Concept navigation">
          <a href="#agenda">Agenda</a>
          <Link href="/research">Research</Link>
          <Link href="/resources">Resources</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <p>Cornell University · Economics</p>
      </header>

      <section className="institutional-hero">
        <img src="/images/weizhe-wang.jpg" alt="Weizhe Wang on a university campus" />
        <div className="institutional-hero-overlay" />
        <div className="institutional-hero-content">
          <p>Economist · Innovation and growth</p>
          <h1>Weizhe Wang</h1>
          <p className="institutional-lede">
            I study how innovation, imitation, and institutions shape productivity
            growth across firms and places.
          </p>
          <div>
            <Link className="institutional-button" href="/research">
              Research <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <a className="institutional-button institutional-button-quiet" href={`mailto:${site.emails.work}`}>
              Email <Mail size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="institutional-agenda" id="agenda">
        <div className="institutional-agenda-heading">
          <p>Research agenda</p>
          <h2>Ideas, firms, and places</h2>
        </div>
        <div className="institutional-agenda-grid">
          {featuredResearch.map((paper, index) => (
            <article key={paper.slug}>
              <p>{String(index + 1).padStart(2, '0')}</p>
              <h3>{paper.title}</h3>
              <span>{paper.fields.slice(0, 2).join(' · ')}</span>
              <Link href="/research" aria-label={`Read about ${paper.title}`}>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
