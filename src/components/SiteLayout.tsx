import Link from 'next/link'
import type { ReactNode } from 'react'
import ParallaxAtmosphere from './ParallaxAtmosphere'

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="help-site">
      <ParallaxAtmosphere />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <nav className="brand-strip" aria-label="Nartstudio sites">
          <a href="https://nartstudio.vercel.app">Nartstudio</a>
          <a href="https://nartstudio.vercel.app/brands">Our brands</a>
          <span>STORIES, MADE TO MOVE YOU</span>
          <a href="https://pylothouse.vercel.app" aria-current="page">Pylothouse</a>
        </nav>
        <div className="site-header-main">
          <Link className="wordmark" href="/" aria-label="Nartstudio Pylothouse Help Centre home">
            <img src="/assets/icons/nartstudio-logo.webp" alt="" />
            NARTSTUDIO <span>PYLOTHOUSE HELP</span>
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/articles">Help library</Link>
            <Link href="/contact">Contact support</Link>
            <a className="header-cta" href="https://pylothouse.vercel.app">Visit Pylothouse <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div><strong>NARTSTUDIO <span> / PYLOTHOUSE HELP</span></strong><p>Clear information for readers, creators and account holders.</p></div>
        <nav aria-label="Footer navigation"><Link href="/articles">Browse articles</Link><Link href="/contact">Contact support</Link><a href="https://pylothouse.vercel.app">Return to Pylothouse ↗</a></nav>
        <small>Information is general guidance. Current product options and applicable policies are shown on Pylothouse.</small>
      </footer>
    </div>
  )
}
