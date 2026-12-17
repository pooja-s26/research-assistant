import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function PaperDetailPage() {
  const { paperId } = useParams();
  const navigate = useNavigate();
  const [paper,   setPaper]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get(`/api/search/${paperId}`);
        setPaper(res.data);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to load paper.');
      } finally {
        setLoading(false);
      }
    }
    if (paperId) load();
  }, [paperId]);

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '64px 0', color: '#a6adc8', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ width: '32px', height: '32px', border: '3px solid #313244', borderTopColor: '#cba6f7', borderRadius: '50%', animation: 'spin 0.7s linear infinite', margin: '0 auto 14px' }} />
      Loading paper…
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  if (error) return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: '#cba6f7', cursor: 'pointer', marginBottom: '16px', fontSize: '14px' }}>← Back</button>
      <div style={{ background: '#f38ba815', border: '1px solid #f38ba840', borderRadius: '12px', padding: '16px', color: '#f38ba8' }}>⚠ {error}</div>
    </div>
  );

  if (!paper) return null;

  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Back */}
      <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: '#cba6f7', cursor: 'pointer', marginBottom: '20px', fontSize: '14px' }}>
        ← Back to Search
      </button>

      {/* Title */}
      <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#cdd6f4', lineHeight: 1.4, marginBottom: '20px' }}>
        {paper.title}
      </h1>

      {/* Meta card */}
      <div style={{ background: '#313244', border: '1px solid #45475a', borderRadius: '16px', padding: '20px', marginBottom: '16px' }}>
        {paper.authors?.length > 0 && (
          <div style={{ marginBottom: '12px', fontSize: '14px', color: '#bac2de' }}>
            <span style={{ color: '#6c7086', marginRight: '8px' }}>👤 Authors:</span>
            {paper.authors.map(a => a.name).join(', ')}
          </div>
        )}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', fontSize: '13px', color: '#a6adc8', marginBottom: '12px' }}>
          {paper.year               && <span>📅 {paper.year}</span>}
          {paper.journal?.name      && <span>📖 {paper.journal.name}</span>}
          {paper.citationCount  > 0 && <span>📝 {paper.citationCount.toLocaleString()} citations</span>}
          {paper.referenceCount > 0 && <span>🔗 {paper.referenceCount} references</span>}
        </div>
        {paper.fieldsOfStudy?.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
            {paper.fieldsOfStudy.map(f => (
              <span key={f} style={{ background: '#cba6f720', color: '#cba6f7', fontSize: '12px', padding: '3px 10px', borderRadius: '999px', border: '1px solid #cba6f730' }}>{f}</span>
            ))}
          </div>
        )}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', paddingTop: '12px', borderTop: '1px solid #45475a', fontSize: '13px' }}>
          {paper.doi     && <a href={`https://doi.org/${paper.doi}`} target="_blank" rel="noreferrer" style={{ color: '#cba6f7', textDecoration: 'none' }}>🔗 DOI</a>}
          {paper.pdfUrl  && <a href={paper.pdfUrl} target="_blank" rel="noreferrer" style={{ color: '#a6e3a1', textDecoration: 'none' }}>📄 Open PDF</a>}
          {paper.url     && <a href={paper.url} target="_blank" rel="noreferrer" style={{ color: '#89b4fa', textDecoration: 'none' }}>🌐 Semantic Scholar</a>}
          {paper.arxivId && <a href={`https://arxiv.org/abs/${paper.arxivId}`} target="_blank" rel="noreferrer" style={{ color: '#fab387', textDecoration: 'none' }}>📑 arXiv</a>}
        </div>
      </div>

      {/* TL;DR */}
      {paper.tldr && (
        <div style={{ background: '#cba6f715', border: '1px solid #cba6f730', borderRadius: '12px', padding: '14px 16px', marginBottom: '16px' }}>
          <span style={{ color: '#cba6f7', fontWeight: 700, fontSize: '13px' }}>TL;DR · </span>
          <span style={{ color: '#bac2de', fontSize: '14px' }}>{paper.tldr}</span>
        </div>
      )}

      {/* Abstract */}
      <div style={{ background: '#313244', border: '1px solid #45475a', borderRadius: '16px', padding: '20px' }}>
        <h2 style={{ color: '#7f849c', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>Abstract</h2>
        {paper.abstract
          ? <p style={{ color: '#bac2de', fontSize: '14px', lineHeight: 1.7 }}>{paper.abstract}</p>
          : <p style={{ color: '#585b70', fontSize: '14px', fontStyle: 'italic' }}>No abstract available.</p>
        }
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
