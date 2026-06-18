import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { matchCareers } from '../lib/matchEngine.js';
import { COLORS, DEMAND_COLORS } from '../theme.js';

export default function ResultsPage() {
  const navigate = useNavigate();
  const [matches, setMatches] = useState([]);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('careerProfile');
    if (!stored) {
      navigate('/');
      return;
    }
    const p = JSON.parse(stored);
    setProfile(p);
    setMatches(matchCareers(p, 8));
  }, [navigate]);

  if (!profile) return null;

  return (
    <div style={{ padding: 24, maxWidth: 640, margin: '0 auto' }}>
      <button
        onClick={() => navigate('/')}
        style={{ background: 'none', border: 'none', color: COLORS.inkSoft, fontSize: 13, cursor: 'pointer', padding: 0, marginBottom: 16 }}
      >
        ← Edit profile
      </button>
      <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.ember, letterSpacing: 2, marginBottom: 8 }}>
        YOUR MATCHES
      </div>
      <h1 style={{ fontSize: 26, fontWeight: 800, color: COLORS.ink, margin: '0 0 8px' }}>
        Career paths for you
      </h1>
      <p style={{ fontSize: 14, color: COLORS.inkSoft, lineHeight: 1.5, margin: '0 0 24px' }}>
        Ranked by fit with your skills, interests, and current demand in Nigeria
        {profile.state ? `, with job links focused on ${profile.state}` : ''}.
      </p>

      {matches.map((item, index) => (
        <div
          key={item.id}
          onClick={() => navigate(`/career/${item.id}`)}
          style={{
            background: COLORS.surface,
            borderRadius: 16,
            border: `1px solid ${COLORS.line}`,
            padding: 20,
            marginBottom: 16,
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(27,42,47,0.06)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: COLORS.line, letterSpacing: 1 }}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <span
              style={{
                background: DEMAND_COLORS[item.demandLevel] || COLORS.inkSoft,
                color: '#fff',
                fontSize: 11,
                fontWeight: 700,
                padding: '4px 10px',
                borderRadius: 999,
              }}
            >
              {item.demandLevel} demand
            </span>
          </div>
          <div style={{ fontSize: 19, fontWeight: 800, color: COLORS.ink }}>{item.title}</div>
          <div style={{ fontSize: 13, color: COLORS.inkSoft, marginBottom: 8 }}>{item.sector}</div>
          {item._reasons.slice(0, 2).map((r, i) => (
            <div key={i} style={{ fontSize: 13, color: COLORS.ink, marginBottom: 2, lineHeight: 1.4 }}>• {r}</div>
          ))}
          <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.ember, marginTop: 8 }}>View details →</div>
        </div>
      ))}
    </div>
  );
}
