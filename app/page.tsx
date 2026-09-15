import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { featuredResearch } from '@/data/research';
import { site } from '@/data/site';

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow">Economist · Cornell University</p>
          <h1>
            Weizhe <span>Wang</span>
          </h1>
          <p className="hero-statement">
            I study how innovation, imitation, and institutions shape productivity
            growth across firms and places.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/research">
              View research <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <a className="button button-quiet" href={`mailto:${site.emails.work}`}>
              <Mail size={16} aria-hidden="true" /> Get in touch
            </a>
          </div>
          <dl className="research-index">
            <div>
              <dt>Fields</dt>
              <dd>{site.fields.join(', ')}</dd>
            </div>
            <div>
              <dt>Methods</dt>
              <dd>{site.methods.join(', ')}</dd>
            </div>
          </dl>
        </div>

        <div className="portrait-wrap">
          <div className="portrait-frame">
            <img
              src="/images/weizhe-wang.jpg"
              alt="Weizhe Wang on a university campus"
            />
          </div>
          <p className="portrait-caption">{site.affiliation} · Ithaca, NY</p>
        </div>
      </section>

      <section className="research-preview shell" aria-labelledby="selected-work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Current work</p>
            <h2 id="selected-work">Selected research</h2>
          </div>
          <Link className="text-link" href="/research">
            All projects <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="paper-list">
          {featuredResearch.map((paper, index) => (
            <article className="paper-row" key={paper.slug}>
              <p className="paper-number">{String(index + 1).padStart(2, '0')}</p>
              <div>
                <p className="paper-status">{paper.status}</p>
                <h3>{paper.title}</h3>
                <p className="paper-meta">{paper.fields.join(' · ')}</p>
              </div>
              <p className="paper-summary">{paper.abstract}</p>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
