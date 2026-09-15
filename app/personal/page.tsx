import type { Metadata } from 'next';
import { PageIntro } from '@/components/page-intro';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: 'Personal',
  description: 'A small personal archive by Weizhe Wang.',
};

export default function PersonalPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro
        index="04"
        eyebrow="Away from the desk"
        title="Personal"
        description="A small visual archive of places, people, and moments outside economics."
      />

      <section className="personal-feature shell">
        <figure>
          <div className="personal-image">
            <img
              src="/images/weizhe-wang.jpg"
              alt="Weizhe Wang on a university campus"
            />
          </div>
          <figcaption>
            <span>Campus notes</span>
            <span>Singapore</span>
          </figcaption>
        </figure>
        <div className="personal-note">
          <p className="eyebrow">Personal archive</p>
          <h2>Life around research</h2>
          <p>
            This page keeps the personal side of the former website in a quieter,
            image-led format. New photographs and short notes can be added as simple
            entries without changing the page layout.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
