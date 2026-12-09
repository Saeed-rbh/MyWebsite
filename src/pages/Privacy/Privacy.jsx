import React from "react";
import { Link } from "react-router-dom";
import SEO from "../../components/SEO/SEO";
import { routeSeo } from "../../data/siteSeo.mjs";
import styles from "./Privacy.module.css";

const privacySeo = routeSeo["/privacy"];

const Privacy = () => {
  return (
    <div className={styles.page} data-site-motion-ignore="true">
      <SEO
        title={privacySeo.title}
        description={privacySeo.description}
        type={privacySeo.type}
      />
      <main className={styles.main}>
        <header className={styles.hero}>
          <span className={styles.eyebrow}>SITE NOTICE · TELEMETRY &amp; CONTACT</span>
          <h1>Privacy Policy &amp; Analytics Notice</h1>
          <p className={styles.lead}>
            How saeedarabha.com handles aggregated analytics, performance telemetry, and direct contact inquiries.
          </p>
        </header>

        <section className={styles.section} aria-labelledby="privacy-overview">
          <h2 id="privacy-overview">Overview</h2>
          <p>
            This website is the personal academic, research, and R&amp;D portfolio of Saeed Arabha (
            <a href="https://www.saeedarabha.com/">https://www.saeedarabha.com</a>). It does not operate user
            accounts, login walls, advertising networks, or third-party data resale.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="privacy-ga4">
          <h2 id="privacy-ga4">Google Analytics 4 (G-F5P7NKYSF4)</h2>
          <p>
            Public pages load Google Analytics 4 (measurement ID <code>G-F5P7NKYSF4</code>) to measure aggregated page
            views, referral paths, and regional traffic patterns. Analytics cookies and browser telemetry may be processed
            by Google under Google Analytics terms. Visitors can block or restrict analytics cookies through browser
            privacy settings or the Google Analytics Opt-out Browser Add-on.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="privacy-speed-insights">
          <h2 id="privacy-speed-insights">Vercel Speed Insights</h2>
          <p>
            The site uses Vercel Speed Insights (<code>@vercel/speed-insights</code>) to collect anonymous Core Web
            Vitals measurements—such as Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative
            Layout Shift (CLS)—so rendering performance and responsiveness regressions can be diagnosed without tracking
            individual identities across websites.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="privacy-external">
          <h2 id="privacy-external">External Links &amp; Direct Correspondence</h2>
          <p>
            Links to external academic and technical platforms—including Google Scholar, ORCID, LinkedIn, ResearchGate,
            GitHub, YorkSpace, publisher DOIs, and optional Calendly scheduling links—are governed by those third-party
            services. Messages sent directly to{" "}
            <a href="mailto:Arabha@Yorku.ca">Arabha@Yorku.ca</a> are used solely to respond to research, engineering, or
            collaboration inquiries.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="privacy-contact">
          <h2 id="privacy-contact">Contact</h2>
          <p>
            Questions about this privacy notice can be directed to{" "}
            <a href="mailto:Arabha@Yorku.ca">Arabha@Yorku.ca</a>.
          </p>
        </section>

        <nav className={styles.backNav} aria-label="Continue exploring">
          <Link to="/">Home</Link>
          <Link to="/R&D-Portfolio">R&amp;D Portfolio</Link>
          <Link to="/AcademicCV">Research Profile</Link>
          <Link to="/Graphene">Graphene</Link>
          <Link to="/metrology">Metrology</Link>
          <Link to="/nanofluids">Nanofluids</Link>
          <Link to="/simulate-atoms">Atomic Simulation</Link>
          <Link to="/venture">Venture</Link>
          <Link to="/journal/">Journal</Link>
        </nav>
      </main>
    </div>
  );
};

export default Privacy;
