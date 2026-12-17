import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const SUGGESTIONS = [
  'transformer attention mechanism',
  'large language models',
  'diffusion models image generation',
  'reinforcement learning robotics',
  'graph neural networks',
  'federated learning privacy',
  'CRISPR gene editing',
  'climate change machine learning',
  'quantum computing algorithms',
  'computer vision object detection',
];

const SUBJECTS = [
  { label: 'Computer Science', icon: '💻', value: 'Computer Science' },
  { label: 'Medicine',         icon: '🏥', value: 'Medicine' },
  { label: 'Biology',          icon: '🧬', value: 'Biology' },
  { label: 'Physics',          icon: '⚛️', value: 'Physics' },
  { label: 'Mathematics',      icon: '📐', value: 'Mathematics' },
  { label: 'Chemistry',        icon: '🧪', value: 'Chemistry' },
  { label: 'Engineering',      icon: '⚙️', value: 'Engineering' },
  { label: 'Psychology',       icon: '🧠', value: 'Psychology' },
  { label: 'Economics',        icon: '📊', value: 'Economics' },
  { label: 'Environmental Science', icon: '🌍', value: 'Environmental Science' },
];

const CURRENT_YEAR = new Date().getFullYear();

// ── Styles ────────────────────────────────────────────────────────────────────
const s = {
  page:        { fontFamily: 'Inter, system-ui, sans-serif' },
  hero:        { textAlign: 'center', marginBottom: '36px', paddingTop: '8px' },
  heroIcon:    { fontSize: '48px', marginBottom: '12px' },
  heroTitle:   { fontSize: '32px', fontWeight: 800, color: '#cdd6f4', marginBottom: '8px', letterSpacing: '-0.5px' },
  heroSub:     { color: '#7f849c', fontSize: '15px' },
  heroAccent:  { color: '#cba6f7' },

  // Search bar
  searchRow:   { display: 'flex', gap: '10px', marginBottom: '20px' },
  input:       { flex: 1, padding: '14px 18px', background: '#313244', border: '2px solid #45475a', borderRadius: '14px', color: '#cdd6f4', fontSize: '15px', outline: 'none', transition: 'border-color 0.2s' },
  searchBtn:   (loading) => ({ padding: '14px 28px', background: loading ? '#585b70' : 'linear-gradient(135deg,#cba6f7,#89b4fa)', color: '#1e1e2e', borderRadius: '14px', border: 'none', fontWeight: 700, fontSize: '14px', cursor: loading ? 'not-allowed' : 'pointer', whiteSpace: 'nowrap', boxShadow: loading ? 'none' : '0 4px 15px #cba6f740' }),

  // Filter card
  filterCard:  { background: '#181825', border: '1px solid #313244', borderRadius: '16px', padding: '20px', marginBottom: '20px' },
  filterTitle: { color: '#7f849c', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' },

  // Year range
  yearRow:     { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px', flexWrap: 'wrap' },
  yearLabel:   { color: '#a6adc8', fontSize: '13px', fontWeight: 600, minWidth: '80px' },
  yearInput:   { padding: '8px 12px', background: '#313244', border: '1px solid #45475a', borderRadius: '10px', color: '#cdd6f4', fontSize: '13px', width: '90px', outline: 'none' },
  yearSep:     { color: '#585b70', fontSize: '16px' },
  yearPreset:  (active) => ({ padding: '5px 12px', background: active ? '#cba6f7' : '#313244', color: active ? '#1e1e2e' : '#a6adc8', border: '1px solid', borderColor: active ? '#cba6f7' : '#45475a', borderRadius: '8px', fontSize: '12px', cursor: 'pointer', fontWeight: active ? 700 : 400 }),

  // Subjects
  subjectGrid: { display: 'flex', flexWrap: 'wrap', gap: '8px' },
  subjectBtn:  (active) => ({ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', background: active ? '#cba6f720' : '#313244', border: '1px solid', borderColor: active ? '#cba6f7' : '#45475a', borderRadius: '10px', color: active ? '#cba6f7' : '#a6adc8', fontSize: '13px', cursor: 'pointer', fontWeight: active ? 600 : 400, transition: 'all 0.15s' }),

  // Suggestions
  suggestWrap: { marginBottom: '28px', textAlign: 'center' },
  suggestLbl:  { color: '#585b70', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' },
  suggestChip: { display: 'inline-block', margin: '4px', padding: '7px 15px', background: '#1e1e2e', border: '1px solid #313244', borderRadius: '999px', color: '#89b4fa', fontSize: '12px', cursor: 'pointer', transition: 'all 0.15s' },

  // Loading
  loadWrap:    { textAlign: 'center', padding: '56px 0', color: '#7f849c' },
  spinner:     { width: '36px', height: '36px', border: '3px solid #313244', borderTopColor: '#cba6f7', borderRadius: '50%', animation: 'spin 0.7s linear infinite', margin: '0 auto 14px' },

  // Error
  errBox:      { background: '#f38ba815', border: '1px solid #f38ba840', borderRadius: '12px', padding: '14px 18px', color: '#f38ba8', fontSize: '14px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' },

  // Results header
  resultsMeta: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', fontSize: '13px', color: '#6c7086' },
  resultsCount:{ color: '#a6adc8', fontWeight: 600 },

  // Paper card
  card:        { background: '#1e1e2e', border: '1px solid #313244', borderRadius: '16px', padding: '20px', marginBottom: '12px', cursor: 'pointer', transition: 'all 0.2s', position: 'relative', overflow: 'hidden' },
  cardAccent:  { position: 'absolute', top: 0, left: 0, width: '3px', height: '100%', background: 'linear-gradient(180deg,#cba6f7,#89b4fa)', borderRadius: '16px 0 0 16px' },
  cardRank:    { position: 'absolute', top: '16px', right: '16px', width: '24px', height: '24px', background: '#313244', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', color: '#585b70', fontWeight: 700 },
  cardTitle:   { fontSize: '15px', fontWeight: 700, color: '#cdd6f4', marginBottom: '10px', lineHeight: 1.45, paddingRight: '32px' },
  cardMeta:    { display: 'flex', flexWrap: 'wrap', gap: '14px', fontSize: '12px', color: '#6c7086', marginBottom: '10px' },
  cardSnippet: { color: '#7f849c', fontSize: '13px', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '12px' },
  cardFooter:  { display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' },
  fieldBadge:  { background: '#cba6f715', color: '#cba6f7', fontSize: '11px', padding: '3px 10px', borderRadius: '999px', border: '1px solid #cba6f730' },
  citeBadge:   (count) => ({ background: count > 500 ? '#a6e3a115' : count > 100 ? '#89b4fa15' : '#45475a', color: count > 500 ? '#a6e3a1' : count > 100 ? '#89b4fa' : '#585b70', fontSize: '11px', padding: '3px 10px', borderRadius: '999px', border: `1px solid ${count > 500 ? '#a6e3a130' : count > 100 ? '#89b4fa30' : '#45475a'}` }),
  pdfLink:     { color: '#a6e3a1', fontSize: '12px', textDecoration: 'none', background: '#a6e3a115', padding: '3px 10px', borderRadius: '999px', border: '1px solid #a6e3a130' },

  // Empty state
  empty:       { textAlign: 'center', padding: '56px 0', color: '#585b70' },
  emptyIcon:   { fontSize: '48px', marginBottom: '12px' },
};

// Year preset options
const YEAR_PRESETS = [
  { label: 'All time', from: undefined, to: undefined },
  { label: 'Last year', from: CURRENT_YEAR - 1, to: CURRENT_YEAR },
  { label: '5 years',  from: CURRENT_YEAR - 5, to: CURRENT_YEAR },
  { label: '10 years', from: CURRENT_YEAR - 10, to: CURRENT_YEAR },
];

export default function SearchPage() {
  const [query,      setQuery]      = useState('');
  const [papers,     setPapers]     = useState([]);
  const [total,      setTotal]      = useState(0);
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState('');
  const [searched,   setSearched]   = useState(false);

  // Filters
  const [yearFrom,   setYearFrom]   = useState('');
  const [yearTo,     setYearTo]     = useState('');
  const [subjects,   setSubjects]   = useState([]);
  const [activePreset, setActivePreset] = useState(0);

  const navigate = useNavigate();

  function toggleSubject(val) {
    setSubjects(prev => prev.includes(val) ? prev.filter(s => s !== val) : [...prev, val]);
  }

  function applyPreset(idx) {
    setActivePreset(idx);
    const p = YEAR_PRESETS[idx];
    setYearFrom(p.from ? String(p.from) : '');
    setYearTo(p.to   ? String(p.to)   : '');
  }

  async function doSearch(q) {
    const trimmed = (q || query).trim();
    if (!trimmed) return;
    setLoading(true);
    setError('');
    setSearched(true);
    try {
      const params = { q: trimmed, limit: 10 };
      if (yearFrom) params.yearFrom = yearFrom;
      if (yearTo)   params.yearTo   = yearTo;
      if (subjects.length > 0) params.fields = subjects.join(',');
      const res = await axios.get('/api/search', { params });
      setPapers(res.data.papers || []);
      setTotal(res.data.total  || 0);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Search failed. Make sure the backend is running.');
      setPapers([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={s.page}>
      {/* Hero */}
      <div style={s.hero}>
        <div style={s.heroIcon}>🔬</div>
        <h1 style={s.heroTitle}>
          AI <span style={s.heroAccent}>Research</span> Paper Assistant
        </h1>
        <p style={s.heroSub}>Search millions of academic papers from Semantic Scholar</p>
      </div>

      {/* Search bar */}
      <div style={s.searchRow}>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && doSearch()}
          onFocus={e  => e.target.style.borderColor = '#cba6f7'}
          onBlur={e   => e.target.style.borderColor = '#45475a'}
          placeholder="Search by topic, author, or keyword…"
          style={s.input}
        />
        <button
          onClick={() => doSearch()}
          disabled={loading || !query.trim()}
          style={s.searchBtn(loading)}
        >
          {loading ? '⏳ Searching…' : '🔍 Search'}
        </button>
      </div>

      {/* Filter card */}
      <div style={s.filterCard}>
        {/* Year range */}
        <div style={s.filterTitle}>📅 Year Range</div>
        <div style={s.yearRow}>
          <span style={s.yearLabel}>From / To</span>
          <input
            type="number" placeholder={`${CURRENT_YEAR - 10}`}
            value={yearFrom} onChange={e => { setYearFrom(e.target.value); setActivePreset(-1); }}
            style={s.yearInput}
          />
          <span style={s.yearSep}>→</span>
          <input
            type="number" placeholder={`${CURRENT_YEAR}`}
            value={yearTo} onChange={e => { setYearTo(e.target.value); setActivePreset(-1); }}
            style={s.yearInput}
          />
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {YEAR_PRESETS.map((p, i) => (
              <button key={p.label} onClick={() => applyPreset(i)} style={s.yearPreset(activePreset === i)}>
                {p.label}
              </button>
            ))}
          </div>
          {(yearFrom || yearTo) && (
            <button onClick={() => { setYearFrom(''); setYearTo(''); setActivePreset(0); }}
              style={{ background: 'none', border: 'none', color: '#f38ba8', fontSize: '12px', cursor: 'pointer' }}>
              ✕ Clear
            </button>
          )}
        </div>

        {/* Subject filter */}
        <div style={s.filterTitle}>🏷️ Fields of Study</div>
        <div style={s.subjectGrid}>
          {SUBJECTS.map(sub => (
            <button key={sub.value} onClick={() => toggleSubject(sub.value)} style={s.subjectBtn(subjects.includes(sub.value))}>
              <span>{sub.icon}</span>
              <span>{sub.label}</span>
            </button>
          ))}
          {subjects.length > 0 && (
            <button onClick={() => setSubjects([])}
              style={{ padding: '7px 14px', background: 'none', border: '1px solid #f38ba840', borderRadius: '10px', color: '#f38ba8', fontSize: '12px', cursor: 'pointer' }}>
              ✕ Clear all
            </button>
          )}
        </div>
      </div>

      {/* Suggestions */}
      {!searched && (
        <div style={s.suggestWrap}>
          <div style={s.suggestLbl}>✨ Popular topics</div>
          <div>
            {SUGGESTIONS.map(sg => (
              <span key={sg} style={s.suggestChip}
                onClick={() => { setQuery(sg); doSearch(sg); }}
                onMouseEnter={e => { e.target.style.borderColor = '#cba6f7'; e.target.style.color = '#cba6f7'; }}
                onMouseLeave={e => { e.target.style.borderColor = '#313244'; e.target.style.color = '#89b4fa'; }}>
                {sg}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div style={s.loadWrap}>
          <div style={s.spinner} />
          <div style={{ fontSize: '14px' }}>Searching papers…</div>
          <div style={{ fontSize: '12px', marginTop: '6px', color: '#585b70' }}>This may take a few seconds</div>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div style={s.errBox}>
          <span style={{ fontSize: '18px' }}>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {/* Results header */}
      {!loading && papers.length > 0 && (
        <div style={s.resultsMeta}>
          <span>Showing <span style={s.resultsCount}>{papers.length}</span> of <span style={s.resultsCount}>{total.toLocaleString()}</span> results</span>
          {subjects.length > 0 && <span>Filtered: {subjects.join(', ')}</span>}
          {(yearFrom || yearTo) && <span>{yearFrom || '…'} – {yearTo || CURRENT_YEAR}</span>}
        </div>
      )}

      {/* Empty */}
      {!loading && searched && papers.length === 0 && !error && (
        <div style={s.empty}>
          <div style={s.emptyIcon}>🔍</div>
          <div style={{ fontSize: '15px', marginBottom: '6px', color: '#a6adc8' }}>No papers found</div>
          <div style={{ fontSize: '13px' }}>Try different keywords or adjust the filters</div>
        </div>
      )}

      {/* Paper cards */}
      <div>
        {papers.map((paper, i) => (
          <div key={paper.id || i} style={s.card}
            onClick={() => navigate(`/paper/${paper.id}`)}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#cba6f750'; e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 8px 32px #cba6f720'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#313244'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>

            {/* Left accent bar */}
            <div style={s.cardAccent} />

            {/* Rank badge */}
            <div style={s.cardRank}>{i + 1}</div>

            {/* Title */}
            <h3 style={s.cardTitle}>{paper.title}</h3>

            {/* Meta */}
            <div style={s.cardMeta}>
              {paper.authors?.length > 0 && (
                <span>👤 {paper.authors.slice(0, 3).map(a => a.name).join(', ')}{paper.authors.length > 3 ? ` +${paper.authors.length - 3}` : ''}</span>
              )}
              {paper.year       && <span>📅 {paper.year}</span>}
              {paper.journal?.name && <span>📖 {paper.journal.name}</span>}
            </div>

            {/* TL;DR or abstract */}
            {(paper.tldr || paper.abstract) && (
              <p style={s.cardSnippet}>
                {paper.tldr
                  ? <><span style={{ color: '#fab387', fontWeight: 700 }}>TL;DR: </span>{paper.tldr}</>
                  : paper.abstract}
              </p>
            )}

            {/* Footer */}
            <div style={s.cardFooter}>
              <span style={s.citeBadge(paper.citationCount)}>
                📝 {paper.citationCount?.toLocaleString() || 0} citations
              </span>
              {paper.fieldsOfStudy?.slice(0, 2).map(f => (
                <span key={f} style={s.fieldBadge}>{f}</span>
              ))}
              <div style={{ flex: 1 }} />
              {paper.pdfUrl && (
                <a href={paper.pdfUrl} target="_blank" rel="noreferrer"
                  onClick={e => e.stopPropagation()} style={s.pdfLink}>
                  📄 PDF
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
