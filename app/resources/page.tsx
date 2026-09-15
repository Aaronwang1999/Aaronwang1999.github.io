import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '@/components/page-intro';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: 'Resources',
  description: 'Economics notes and research resources prepared by Weizhe Wang.',
};

const notes = [
  {
    title: 'Causality: An Overview',
    description: 'A compact guide to causal questions and empirical research design.',
    href: 'https://www.dropbox.com/scl/fi/rcsp70q7byezzx6z41kog/Causality-An-Overiew_Weizhe-Wang.pdf?dl=0&rlkey=b34yddjx0qjmqjtwn9mj7l2a7&st=t5r27thu',
  },
  {
    title: 'Learn Advanced Macro as a Beginner',
    description: 'Notes for first-year PhD students preparing for macroeconomics qualifying exams.',
    href: 'https://www.dropbox.com/scl/fi/4m3yksl9ttf3r60az33hp/Weizhe_LAMAB.pdf?dl=0&rlkey=vu23p8ljafbld8lb39ydycsss&st=rj94rjf5',
  },
  {
    title: 'Quantitative Methods in Macroeconomics',
    description: 'Numerical methods and quantitative approaches used in modern macroeconomics.',
    href: 'https://www.dropbox.com/scl/fi/hjm3swcw082spj9441f85/Numerical_Method.pdf?dl=0&rlkey=gj0066kik7v0s9tecullf2xmv&st=riy3dqr5',
  },
  {
    title: 'Notes on the New Keynesian Model',
    description: 'A practical set of notes on the core New Keynesian framework.',
    href: 'https://www.dropbox.com/scl/fi/zgddp6ccfm4468ck8evzh/PS_Macro_Notes.pdf?dl=0&rlkey=r7sioh8iv8sgsivpcdaq02i7o&st=kxf65513',
  },
];

const readingAreas = [
  {
    title: 'Chinese economy',
    text: 'Institutions, resource allocation, political economy, environmental regulation, and productivity.',
  },
  {
    title: 'Trade and space',
    text: 'Firm heterogeneity, structural transformation, urban models, trade-induced technical change, and knowledge diffusion.',
  },
  {
    title: 'Innovation and growth',
    text: 'Creative destruction, business dynamism, innovation policy, product life cycles, and the returns to research.',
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
        description="Course notes, methodological guides, and reading paths for students and researchers in macroeconomics."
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
              <span className="resource-number">{String(index + 1).padStart(2, '0')}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
              <h3>{note.title}</h3>
              <p>{note.description}</p>
              <span className="resource-format">PDF · External</span>
            </a>
          ))}
        </div>

        <div className="reading-list">
          <div>
            <p className="eyebrow">Reading map</p>
            <h2>Research foundations</h2>
          </div>
          <div className="reading-columns">
            {readingAreas.map((area) => (
              <article key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
