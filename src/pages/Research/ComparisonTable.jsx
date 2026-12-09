import React from 'react';
import { Link } from 'react-router-dom';
import styles from './GrapheneArticle.module.css';

/**
 * Clean, scannable semantic comparison table styled to match the research guide aesthetic.
 */
export default function ComparisonTable({
  id,
  eyebrow,
  title,
  intro,
  caption,
  columns = [],
  rows = [],
  note,
  links = [],
  onJump,
}) {
  if (!columns.length || !rows.length) return null;

  return (
    <section id={id} className={styles.comparisonSection} aria-labelledby={id ? `${id}-title` : undefined}>
      <header className={styles.comparisonHeader}>
        {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
        {title && <h3 id={id ? `${id}-title` : undefined}>{title}</h3>}
        {intro && <p>{intro}</p>}
      </header>

      <div className={styles.comparisonTableWrap} tabIndex={0} role="region" aria-label={caption || title}>
        <table className={styles.comparisonTable}>
          {caption && <caption>{caption}</caption>}
          <thead>
            <tr>
              {columns.map(col => (
                <th key={col} scope="col">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.id || row.heading}>
                <th scope="row">
                  {row.jumpId && onJump ? (
                    <a
                      href={`#${row.jumpId}`}
                      className={styles.tableJumpLink}
                      onClick={event => {
                        event.preventDefault();
                        onJump(row.jumpId);
                      }}
                    >
                      {row.heading} <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    row.heading
                  )}
                </th>
                {row.cells.map((cell, index) => (
                  <td key={columns[index + 1] || index}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {note && <p className={styles.comparisonNote}>{note}</p>}

      {links.length > 0 && (
        <div className={styles.comparisonLinks}>
          {links.map(item =>
            item.external ? (
              <a key={item.to} href={item.to} target="_blank" rel="noopener noreferrer">
                {item.label} ↗
              </a>
            ) : (
              <Link key={item.to} to={item.to}>
                {item.label} ↗
              </Link>
            )
          )}
        </div>
      )}
    </section>
  );
}
