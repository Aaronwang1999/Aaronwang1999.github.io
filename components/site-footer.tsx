import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="site-footer shell">
      <p>Weizhe Wang · Department of Economics, Cornell University</p>
      <p className="footer-links">
        <Link href="/research">Research</Link>
        <a href="mailto:ww572@cornell.edu">Email</a>
        <a href="https://github.com/Aaronwang1999">GitHub</a>
      </p>
    </footer>
  );
}
