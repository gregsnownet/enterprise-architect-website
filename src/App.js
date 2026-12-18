import React, { useCallback, useEffect, useState } from 'react';

import Header from './components/Header';
import Hero from './components/Hero';
import SectionHead from './components/SectionHead';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

import { SITE, STANDFIRSTS, TABS } from './content/site';
import './styles/site.css';

const SECTIONS = {
  about: About,
  projects: Projects,
  experience: Experience,
  skills: Skills,
  contact: Contact
};

const DEFAULT_TAB = 'about';

/* Hash routes (#/projects) rather than component state, so every section is
   shareable and deep-linkable — worth it with recruiters as an audience — and
   without the SPA rewrite that path routing would need from Amplify. */
function tabFromHash() {
  const key = window.location.hash.replace(/^#\/?/, '');
  return SECTIONS[key] ? key : null;
}

export default function App() {
  const [tab, setTab] = useState(() => tabFromHash() || DEFAULT_TAB);

  useEffect(() => {
    /* Hashes that are not routes (the skip link's #main, say) leave the
       current section alone. */
    const onHashChange = () => setTab((current) => tabFromHash() || current);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const { label } = TABS.find((t) => t.key === tab);
    document.title = `${label} · ${SITE.name} — ${SITE.role}`;
  }, [tab]);

  /* The only motion on the site, so it is the only thing gated on the
     reduced-motion preference. */
  const scrollToTop = useCallback(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  }, []);

  const goToContact = useCallback(() => {
    window.location.hash = '#/contact';
    scrollToTop();
  }, [scrollToTop]);

  const meta = TABS.find((t) => t.key === tab);
  const Section = SECTIONS[tab];

  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header tab={tab} onNavigate={scrollToTop} />
      <main id="main" tabIndex={-1}>
        <Hero onNavigate={scrollToTop} />
        <section className="section">
          <div className="wrap section__inner">
            <SectionHead
              numeral={meta.numeral}
              title={meta.label}
              path={meta.path}
              domain={SITE.domain}
              standfirst={STANDFIRSTS[tab]}
            />
            <div className="section__body">
              <Section onGoToContact={goToContact} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
