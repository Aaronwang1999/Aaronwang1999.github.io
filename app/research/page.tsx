import type { Metadata } from 'next';
import { PageIntro } from '@/components/page-intro';
import { PaperCard } from '@/components/paper-card';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { publications, workingPapers, worksInProgress } from '@/data/research';

export const metadata: Metadata = {
  title: 'Research',
  description: 'Working papers, current projects, and publications by Weizhe Wang.',
};

export default function ResearchPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro
        index="02"
        eyebrow="Research portfolio"
        title="Research"
        description="My work combines microdata, causal inference, and quantitative models to study innovation, knowledge diffusion, and productivity growth."
      />

      <section className="research-section shell" aria-labelledby="working-papers">
        <div className="research-section-label">
          <h2 id="working-papers">Working papers</h2>
          <p>{String(workingPapers.length).padStart(2, '0')}</p>
        </div>
        <div className="research-card-list">
          {workingPapers.map((paper, index) => (
            <PaperCard paper={paper} index={index} key={paper.slug} />
          ))}
        </div>
      </section>

      <section className="research-section shell" aria-labelledby="in-progress">
        <div className="research-section-label">
          <h2 id="in-progress">Work in progress</h2>
          <p>{String(worksInProgress.length).padStart(2, '0')}</p>
        </div>
        <div className="research-card-list research-card-list-compact">
          {worksInProgress.map((paper, index) => (
            <PaperCard paper={paper} index={index} key={paper.slug} />
          ))}
        </div>
      </section>

      <section className="research-section shell" aria-labelledby="publications">
        <div className="research-section-label">
          <h2 id="publications">Publications</h2>
          <p>{String(publications.length).padStart(2, '0')}</p>
        </div>
        <div className="research-card-list">
          {publications.map((paper, index) => (
            <PaperCard paper={paper} index={index} key={paper.slug} />
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
