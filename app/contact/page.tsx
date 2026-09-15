import type { Metadata } from 'next';
import { ArrowUpRight, Code2, Mail, MapPin } from 'lucide-react';
import { PageIntro } from '@/components/page-intro';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact information for Weizhe Wang at Cornell University.',
};

export default function ContactPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro
        index="05"
        eyebrow="Contact"
        title="Get in touch"
        description="For research conversations, seminar invitations, and questions about shared materials."
      />

      <section className="contact-grid shell">
        <a className="contact-primary" href={`mailto:${site.emails.work}`}>
          <Mail size={24} aria-hidden="true" />
          <span>Work email</span>
          <strong>{site.emails.work}</strong>
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>
        <div className="contact-card">
          <Mail size={20} aria-hidden="true" />
          <span>Personal email</span>
          <a href={`mailto:${site.emails.personal}`}>{site.emails.personal}</a>
        </div>
        <div className="contact-card">
          <MapPin size={20} aria-hidden="true" />
          <span>Office</span>
          <address>{site.address.join('\n')}</address>
        </div>
        <div className="contact-card">
          <Code2 size={20} aria-hidden="true" />
          <span>Code</span>
          <a href={site.github}>github.com/Aaronwang1999</a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
