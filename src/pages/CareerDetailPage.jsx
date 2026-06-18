import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { matchCareers, getCareerById, getOpportunitiesForCareer } from '../lib/matchEngine.js';
import { buildJobBoardLinks } from '../lib/jobBoards.js';
import Section from '../components/Section.jsx';
import { COLORS } from '../theme.js';

export default function CareerDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [career, setCareer] = useState(null);
  const [reasons, setReasons] = useState([]);
  const [userState, setUserState] = useState('');

  useEffect(() => {
    const base = getCareerById(id);
    if (!base) {
      navigate('/results');
      return;
    }
    setCareer(base);

    // Recompute reasons if we have a stored profile
    const stored = sessionStorage.getItem('careerProfile');
    if (stored) {
      const profile = JSON.parse(stored);
      const matched = matchCareers(profile, 8).find((c) => c.id === id);
      if (matched) setReasons(matched._reasons);
      if (profile.state) setUserState(profile.state);
    }
  }, [id, navigate]);

  if (!career) return null;

  const opps = getOpportunitiesForCareer(career.id);
  const jobBoards = buildJobBoardLinks(career, userState);

  return (
    <div style={{ padding: 24, maxWidth: 640, margin: '0 auto' }}>
      <button
        onClick={() => navigate(-1)}
        style={{ background: 'none', border: 'none', color: COLORS.inkSoft, fontSize: 13, cursor: 'pointer', padding: 0, marginBottom: 16 }}
      >
        ← Back
      </button>
      <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.ember, letterSpacing: 2, marginBottom: 8 }}>
        {career.sector.toUpperCase()}
      </div>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: COLORS.ink, margin: '0 0 20px' }}>{career.title}</h1>

      <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
        <div style={{ flex: 1, background: COLORS.greenSoft, borderRadius: 12, padding: 12 }}>
          <div style={{ fontSize: 11, color: COLORS.green, fontWeight: 700, marginBottom: 4 }}>Entry-level (₦/month)</div>
          <div style={{ fontSize: 15, color: COLORS.ink, fontWeight: 800 }}>{career.salary.entry}</div>
        </div>
        <div style={{ flex: 1, background: COLORS.greenSoft, borderRadius: 12, padding: 12 }}>
          <div style={{ fontSize: 11, color: COLORS.green, fontWeight: 700, marginBottom: 4 }}>Mid-level (₦/month)</div>
          <div style={{ fontSize: 15, color: COLORS.ink, fontWeight: 800 }}>{career.salary.mid}</div>
        </div>
      </div>

      <Section title="Find current openings">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
          {jobBoards.map((board) => (
            <a
              key={board.name}
              href={board.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: COLORS.ember,
                color: '#fff',
                fontSize: 13,
                fontWeight: 700,
                padding: '10px 16px',
                borderRadius: 999,
                textDecoration: 'none',
              }}
            >
              {board.name} →
            </a>
          ))}
        </div>
        <div style={{ fontSize: 12, color: COLORS.inkSoft, lineHeight: 1.4 }}>
          These links open a live, up-to-date search for "{career.title}" roles
          {userState ? ` in ${userState}` : ' in Nigeria'} — always current,
          unlike a fixed list of postings.
          {!userState && ' Set a preferred state on the profile page to narrow results by location.'}
        </div>
      </Section>

      {reasons.length > 0 && (
        <Section title="Why this fits you">
          {reasons.map((r, i) => (
            <div key={i} style={{ fontSize: 14, color: COLORS.ink, lineHeight: 1.5, marginBottom: 4 }}>• {r}</div>
          ))}
        </Section>
      )}

      <Section title="Skills you'll need">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {career.requiredSkills.map((s) => (
            <span key={s} style={{ background: COLORS.surface, border: `1px solid ${COLORS.line}`, borderRadius: 999, padding: '6px 12px', fontSize: 12, fontWeight: 600, color: COLORS.ink }}>
              {s}
            </span>
          ))}
        </div>
      </Section>

      <Section title="Companies known to hire for this role">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {career.hiringCompanies.map((c) => (
            <span key={c} style={{ background: COLORS.emberSoft, border: `1px solid ${COLORS.ember}33`, borderRadius: 999, padding: '6px 12px', fontSize: 12, fontWeight: 600, color: COLORS.ink }}>
              {c}
            </span>
          ))}
        </div>
        <div style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 8, lineHeight: 1.4 }}>
          Companies that regularly hire for this type of role. Use the job board links above for live openings.
        </div>
      </Section>

      <Section title="Educational background">
        {career.educationLevel.map((e, i) => (
          <div key={i} style={{ fontSize: 14, color: COLORS.ink, lineHeight: 1.5, marginBottom: 4 }}>• {e}</div>
        ))}
      </Section>

      <Section title="Recommended courses & certifications">
        {career.courses.map((c, i) => (
          <a
            key={i}
            href={c.link || undefined}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'block',
              background: COLORS.surface,
              border: `1px solid ${COLORS.line}`,
              borderRadius: 12,
              padding: 12,
              marginBottom: 8,
              textDecoration: 'none',
              boxShadow: '0 2px 8px rgba(27,42,47,0.06)',
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.ink }}>{c.name}</div>
            <div style={{ fontSize: 12, color: COLORS.inkSoft }}>{c.provider} · {c.cost}</div>
          </a>
        ))}
      </Section>

      {opps.length > 0 && (
        <Section title="Related scholarships & programmes">
          {opps.map((o) => (
            <a
              key={o.id}
              href={o.link || undefined}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                background: COLORS.surface,
                border: `1px solid ${COLORS.line}`,
                borderRadius: 12,
                padding: 12,
                marginBottom: 8,
                textDecoration: 'none',
                boxShadow: '0 2px 8px rgba(27,42,47,0.06)',
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.ink }}>{o.name}</div>
              <div style={{ fontSize: 12, color: COLORS.inkSoft }}>{o.type} · {o.eligibility}</div>
              <div style={{ fontSize: 12, color: COLORS.inkSoft }}>{o.deadlineNote}</div>
            </a>
          ))}
        </Section>
      )}

      <Section title="Labour market note">
        <div style={{ fontSize: 14, color: COLORS.ink, lineHeight: 1.5 }}>{career.growthNote}</div>
      </Section>
    </div>
  );
}
