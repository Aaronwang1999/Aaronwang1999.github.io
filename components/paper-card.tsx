import { ArrowUpRight } from 'lucide-react';
import type { ResearchProject } from '@/data/research';

export function PaperCard({ paper, index }: { paper: ResearchProject; index: number }) {
  return (
    <article className="research-card">
      <p className="paper-number">{String(index + 1).padStart(2, '0')}</p>
      <div className="research-card-main">
        <div className="research-card-topline">
          <p className="paper-status">{paper.status}</p>
          {paper.paperUrl ? (
            <a className="paper-link" href={paper.paperUrl}>
              Paper <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : null}
        </div>
        <h3>{paper.title}</h3>
        <p className="author-line">
          {paper.authors.length ? `With ${paper.authors.join(', ')}` : 'Solo authored'}
        </p>
        {paper.publication ? <p className="publication-line">{paper.publication}</p> : null}
        <ul className="field-list" aria-label="Research fields">
          {paper.fields.map((field) => (
            <li key={field}>{field}</li>
          ))}
        </ul>
        {paper.abstract || paper.note ? (
          <details>
            <summary>Abstract and details</summary>
            {paper.abstract ? <p>{paper.abstract}</p> : null}
            {paper.note ? <p className="research-note">{paper.note}</p> : null}
          </details>
        ) : null}
      </div>
    </article>
  );
}
