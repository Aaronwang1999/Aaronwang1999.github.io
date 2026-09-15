import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Weizhe Wang | Economist',
    template: '%s | Weizhe Wang',
  },
  description:
    'Weizhe Wang is an economist at Cornell University studying growth, innovation, trade, and firm dynamics.',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
