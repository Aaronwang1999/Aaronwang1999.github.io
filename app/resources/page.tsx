import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '@/components/page-intro';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { readingCollections } from '@/data/reading-list';

export const metadata: Metadata = {
  title: 'Resources',
  description:
    'Economics notes and research resources prepared by Weizhe Wang.',
};

const notes = [
  {
    title: 'Causality: An Overview',
    description:
      'A compact guide to causal questions and empirical research design.',
    href: 'https://www.dropbox.com/scl/fi/rcsp70q7byezzx6z41kog/Causality-An-Overiew_Weizhe-Wang.pdf?dl=0&rlkey=b34yddjx0qjmqjtwn9mj7l2a7&st=t5r27thu',
  },
  {
    title: 'Learn Advanced Macro as a Beginner',
    description:
      'Notes for first-year PhD students preparing for macroeconomics qualifying exams.',
    href: 'https://www.dropbox.com/scl/fi/4m3yksl9ttf3r60az33hp/Weizhe_LAMAB.pdf?dl=0&rlkey=vu23p8ljafbld8lb39ydycsss&st=rj94rjf5',
  },
  {
    title: 'Quantitative Methods in Macroeconomics',
    description:
      'Numerical methods and quantitative approaches used in modern macroeconomics.',
    href: 'https://www.dropbox.com/scl/fi/hjm3swcw082spj9441f85/Numerical_Method.pdf?dl=0&rlkey=gj0066kik7v0s9tecullf2xmv&st=riy3dqr5',
  },
  {
    title: 'Notes on the New Keynesian Model',
    description:
      'A practical set of notes on the core New Keynesian framework.',
    href: 'https://www.dropbox.com/scl/fi/zgddp6ccfm4468ck8evzh/PS_Macro_Notes.pdf?dl=0&rlkey=r7sioh8iv8sgsivpcdaq02i7o&st=kxf65513',
  },
];

export default function ResourcesPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro
        index="03"
        eyebrow="Open materials"
        title="Resources"
        description="Course notes, methodological guides, and a research bibliography for students and researchers in macroeconomics."
      />

      <section className="resources-shell shell">
        <div className="section-heading resources-heading">
          <div>
            <p className="eyebrow">Downloadable notes</p>
            <h2>Teaching and methods</h2>
          </div>
        </div>
        <div className="resource-grid">
          {notes.map((note, index) => (
            <a className="resource-card" href={note.href} key={note.title}>
              <span className="resource-number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <ArrowUpRight size={18} aria-hidden="true" />
              <h3>{note.title}</h3>
              <p>{note.description}</p>
              <span className="resource-format">PDF · External</span>
            </a>
          ))}
        </div>

        <div className="reading-list">
          <div className="reading-list-heading">
            <div>
              <p className="eyebrow">Selected bibliography</p>
              <h2>Research reading</h2>
            </div>
            <p>
              Papers that inform my work on the Chinese economy, trade, spatial
              economics, innovation, and growth.
            </p>
          </div>
          <div className="reading-library">
            {readingCollections.map((collection, collectionIndex) => (
              <section className="reading-group" key={collection.title}>
                <div className="reading-group-heading">
                  <span className="reading-group-number">
                    {String(collectionIndex + 1).padStart(2, '0')}
                  </span>
                  <h3>{collection.title}</h3>
                  <p>{collection.papers.length} papers</p>
                </div>
                <ol className="reading-paper-list">
                  {collection.papers.map((paper, paperIndex) => (
                    <li key={paper.title}>
                      <a href={paper.href} target="_blank" rel="noreferrer">
                        <span className="reading-paper-number">
                          {String(paperIndex + 1).padStart(2, '0')}
                        </span>
                        <span className="reading-paper-copy">
                          <strong>{paper.title}</strong>
                          <span>{paper.authors}</span>
                          <small>{paper.publication}</small>
                        </span>
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
