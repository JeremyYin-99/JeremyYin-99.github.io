import React from 'react';

type Paper = {
  title: string;
  abstract?: string;
  authors?: string;
  year?: string | number;
  doi?: string;
  pdf?: string | false;
  figures?: string[]; // image URLs
};

type Props = {
  paper: Paper | null;
  onClose: () => void;
};

export const PaperDetailModal: React.FC<Props> = ({ paper, onClose }) => {
  if (!paper) return null;
  const downloadPdf = () => {
    if (!paper.pdf) return;
    const a = document.createElement('a');
    a.href = paper.pdf as string;
    a.download = `${paper.title}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const copyBibtex = async () => {
    const { toBibtex } = await import('../utils/citation');
    const bib = toBibtex({
      title: paper.title,
      authors: paper.authors || '',
      year: String(paper.year || ''),
      doi: paper.doi || '',
    });
    await navigator.clipboard.writeText(bib);
    alert('BibTeX copied to clipboard');
  };

  return (
    <div style={backdropStyle} role="dialog" aria-modal="true">
      <div style={modalStyle}>
        <button onClick={onClose} style={closeStyle} aria-label="Close">✕</button>
        <h2>{paper.title}</h2>
        {paper.authors && <p style={{ fontStyle: 'italic' }}>{paper.authors}</p>}
        {paper.year && <p><strong>Year:</strong> {paper.year}</p>}
        {paper.doi && (
          <p>
            <strong>DOI:</strong>{' '}
            <a href={paper.doi.startsWith('http') ? paper.doi : `https://doi.org/${paper.doi}`} target="_blank" rel="noreferrer">{paper.doi}</a>
          </p>
        )}
        {paper.abstract && (
          <div>
            <h3>Abstract</h3>
            <p>{paper.abstract}</p>
          </div>
        )}

        {paper.figures && paper.figures.length > 0 && (
          <div>
            <h3>Figures</h3>
            <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
              {paper.figures.map((src, i) => (
                // eslint-disable-next-line react/no-array-index-key
                <img key={i} src={src} alt={`figure-${i}`} style={{ maxHeight: 160, borderRadius: 6 }} />
              ))}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          {paper.pdf && <button onClick={downloadPdf}>Download PDF</button>}
          <button onClick={copyBibtex}>Copy BibTeX</button>
          <a href={paper.pdf ? paper.pdf : '#'} target="_blank" rel="noreferrer">
            Open in new tab
          </a>
        </div>
      </div>
    </div>
  );
};

const backdropStyle: React.CSSProperties = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(0,0,0,0.4)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
};

const modalStyle: React.CSSProperties = {
  background: 'white',
  padding: 20,
  borderRadius: 8,
  width: 'min(900px, 95%)',
  maxHeight: '90vh',
  overflowY: 'auto',
  position: 'relative',
};

const closeStyle: React.CSSProperties = {
  position: 'absolute',
  right: 12,
  top: 12,
  border: 'none',
  background: 'transparent',
  fontSize: 18,
  cursor: 'pointer',
};

export default PaperDetailModal;
