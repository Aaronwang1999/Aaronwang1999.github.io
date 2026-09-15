import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(
    'https://weizhe-wang-research.aaronweizhewang.chatgpt.site',
  ),
  title: {
    default: 'Weizhe Wang | Economist at Cornell University',
    template: '%s | Weizhe Wang',
  },
  description:
    'Weizhe Wang is an economist at Cornell University studying economic growth, innovation, international trade, labor, firm dynamics, and political economy.',
  keywords: [
    'Weizhe Wang',
    'Weizhe Wang economist',
    'Weizhe Wang Cornell',
    'Cornell economist',
    'economic growth',
    'innovation economics',
    'international trade',
    'firm dynamics',
    'political economy',
    'structural economics',
    'causal inference',
  ],
  authors: [{ name: 'Weizhe Wang', url: '/' }],
  creator: 'Weizhe Wang',
  publisher: 'Weizhe Wang',
  category: 'Economics',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'profile',
    url: '/',
    title: 'Weizhe Wang | Economist at Cornell University',
    description:
      'Research in economic growth, innovation, international trade, labor, firm dynamics, and political economy.',
    siteName: 'Weizhe Wang',
    firstName: 'Weizhe',
    lastName: 'Wang',
  },
  twitter: {
    card: 'summary',
    title: 'Weizhe Wang | Economist at Cornell University',
    description:
      'Research in economic growth, innovation, international trade, labor, firm dynamics, and political economy.',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Weizhe Wang',
  url: 'https://weizhe-wang-research.aaronweizhewang.chatgpt.site',
  image:
    'https://weizhe-wang-research.aaronweizhewang.chatgpt.site/images/weizhe-wang.jpg',
  jobTitle: 'Economist',
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'Cornell University',
    url: 'https://www.cornell.edu/',
  },
  email: 'mailto:ww572@cornell.edu',
  sameAs: [
    'https://weizhewang.weebly.com/',
    'https://github.com/Aaronwang1999',
  ],
  knowsAbout: [
    'Economic growth',
    'Innovation economics',
    'International trade',
    'Labor economics',
    'Firm dynamics',
    'Political economy',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
