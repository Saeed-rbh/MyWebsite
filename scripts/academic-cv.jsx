import React from 'react';
import { renderToBuffer } from '@react-pdf/renderer';
import { academicCV, publications } from '../src/data/academicCV.js';
import ResumePDF from '../src/pages/Resume/PDF/ResumePDF.jsx';

const profileId = 'virtual:academic-profile';
const filename = 'academic-cv.pdf';

// Only serialize fields used by the profile. The raw CV includes personal
// information and the journal contains full articles, neither belongs in this chunk.
const publicSections = new Set(['Qualifications', 'ResearchInterests', 'Skills', 'Awards', 'Teaching', 'Conference']);
const sections = Object.fromEntries(academicCV
  .filter(section => publicSections.has(section.name))
  .map(section => [section.name, section.list]));
const citations = publications.map(({ id, Title, Journal, Year, Authors }) => ({ id, Title, Journal, Year, Authors }));

export default function academicCv() {
  const render = () => renderToBuffer(<ResumePDF cvData={academicCV} />);
  return {
    name: 'academic-cv',
    resolveId(id) {
      if (id === profileId) return '\0' + profileId;
    },
    load(id) {
      if (id === '\0' + profileId) {
        return `export const sections = ${JSON.stringify(sections)};
                export const publications = ${JSON.stringify(citations)};`;
      }
    },
    async generateBundle() {
      this.emitFile({ type: 'asset', fileName: filename, source: await render() });
    },
    configureServer(server) {
      server.middlewares.use('/' + filename, async (_req, res, next) => {
        try {
          const data = await render();
          res.setHeader('Content-Type', 'application/pdf');
          res.end(data);
        } catch (error) {
          next(error);
        }
      });
    },
  };
}
