import Head from 'next/head'
import Link from 'next/link'
import SiteLayout from '../components/SiteLayout'
import { helpArticles } from '../lib/articles'

const categories = [
  ['01', 'Reader basics', 'Finding stories, reading flow and common access questions.', 'getting-started'],
  ['02', 'Creator resources', 'Preparation, presentation and current publishing requirements.', 'creator-preparation'],
  ['03', 'Safety & community', 'Content notes, community standards and reporting concerns.', 'content-notes'],
  ['04', 'Account & privacy', 'Security basics and where to ask about account information.', 'account-security'],
]

export default function HelpHome() {
  return <SiteLayout><Head><title>Pylothouse Help Centre</title><meta name="description" content="Find practical reader, creator, safety and account guidance in the Pylothouse help centre." /></Head>
    <main id="main-content">
      <section className="hero">
        <img className="hero-art" src="/assets/images/news-hero.webp" alt="" fetchPriority="high" />
        <div className="hero-shade" />
        <span className="hero-index">NARTSTUDIO / SUPPORT DESK / 01</span>
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">PYLOTHOUSE SUPPORT / START HERE</p>
            <h1>Make your<br />next move<br /><em>clear.</em></h1>
            <p>Reader questions, creator guidance, account concerns. Find the signal, skip the maze, and get back to the story.</p>
            <div className="hero-actions">
              <Link className="button-primary" href="/articles">Explore the help library <span aria-hidden="true">↗</span></Link>
              <Link className="button-secondary" href="/contact">Talk to support</Link>
            </div>
          </div>
          <aside className="hero-quick-card" aria-label="Quick support routes">
            <p className="eyebrow">QUICK ROUTES / 01—03</p>
            <h2>What brings you here?</h2>
            <Link href="/articles/getting-started">I’m here to read <span>01 ↗</span></Link>
            <Link href="/articles/creator-preparation">I’m making a story <span>02 ↗</span></Link>
            <Link href="/articles/account-security">I need account help <span>03 ↗</span></Link>
          </aside>
        </div>
      </section>
      <section className="section topic-section"><div className="section-heading"><div><p className="eyebrow">FIND THE RIGHT ROUTE</p><h2>How can we help?</h2></div><Link href="/articles">Browse all {helpArticles.length} guides <span aria-hidden="true">↗</span></Link></div><div className="topic-grid">{categories.map(([number, title, summary, slug], index) => {
        const art = ['/assets/universes/lords-lounge.webp', '/assets/images/blog/story-bible.svg', '/assets/images/blog/comic-page-workflow.svg', '/assets/images/news-hero.webp'][index]
        return <Link className="topic-card" href={`/articles/${slug}`} key={number}><img src={art} alt="" loading="lazy" /><span>{number} / 04</span><h3>{title}</h3><p>{summary}</p><b aria-hidden="true">↗</b></Link>
      })}</div></section>
      <section className="section featured-section">
        <div className="featured-image"><img src="/assets/images/blog/story-bible.svg" alt="" loading="lazy" /><span>CREATOR GUIDE / PREPARE TO PUBLISH</span></div>
        <div><p className="eyebrow">CREATOR GUIDE / START HERE</p><h2>{helpArticles[1].title}</h2><p>{helpArticles[1].summary}</p><Link className="text-link" href={`/articles/${helpArticles[1].slug}`}>Read the guide <span aria-hidden="true">↗</span></Link></div>
      </section>
      <section className="help-cta"><div><p className="eyebrow">NEED A PERSON?</p><h2>Support should start<br />with the right context.</h2><p>Send the title or page, what went wrong and what you were trying to do. Please leave passwords and sign-in codes out.</p></div><Link className="button-primary" href="/contact">Get support <span aria-hidden="true">↗</span></Link></section>
    </main>
  </SiteLayout>
}
