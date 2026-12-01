import React, { useRef } from "react";
import { Link } from "react-router-dom";
import SEO from "../../components/SEO/SEO";
import usePageReveals from "../../components/SiteMotion/usePageReveals";
import styles from "./NotFound.module.css";

const destinations = [
  ["/", "Home", "Introduction and research summary"],
  ["/R&D-Portfolio", "R&D Portfolio", "Materials, process development, and metrology"],
  ["/AcademicCV", "Research Profile", "Experience, publications, and methods"],
  ["/venture", "Venture", "Materials commercialization and customer discovery"],
  ["/journal/", "The Journal", "Peer-reviewed papers explained"],
];

export default function NotFound() {
  const pageRef = useRef(null);
  usePageReveals(pageRef);

  return (
    <div ref={pageRef} className={styles.page} data-site-motion-ignore="true">
      <SEO
        title="Page not found | Saeed Arabha"
        description="The requested page could not be found on Saeed Arabha's website."
        noindex
      />
      <main className={styles.main}>
        <p className={styles.eyebrow} data-page-entrance="eyebrow">404 · NOT FOUND</p>
        <h1 className={styles.title} data-page-entrance="title">
          Page <em>not found.</em>
        </h1>
        <p className={styles.lead} data-page-entrance="intro">
          The address you followed does not match a published page, or it may have moved. Choose one of the main sections below to continue exploring.
        </p>
        <nav className={styles.links} aria-label="Suggested pages" data-page-entrance="actions">
          {destinations.map(([to, label, detail]) => (
            <Link key={to} to={to} className={styles.card}>
              <div>
                <strong>{label}</strong>
                <span>{detail}</span>
              </div>
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
      </main>
    </div>
  );
}
