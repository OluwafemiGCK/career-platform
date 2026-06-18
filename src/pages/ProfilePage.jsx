import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Chip from '../components/Chip.jsx';
import { COLORS } from '../theme.js';
import { NIGERIAN_STATES } from '../data/states.js';

const INTEREST_OPTIONS = [
  'technology', 'numbers', 'creativity', 'communication', 'healthcare',
  'agriculture', 'business', 'design', 'research', 'people', 'fieldwork',
  'engineering', 'law', 'education', 'science', 'social media', 'finance',
  'hands-on work', 'organization', 'community', 'sustainability', 'security',
  'logistics', 'hospitality', 'writing', 'visual arts', 'persuasion', 'coordination',
];

const EXPERIENCE_OPTIONS = ['Student', 'Fresh Graduate', '1-2 years', '3+ years'];
const NYSC_OPTIONS = ['Not applicable / Still in school', 'Awaiting NYSC', 'Currently serving (NYSC)', 'NYSC completed'];
const SALARY_OPTIONS = ['Under ₦100,000', '₦100,000 – ₦250,000', '₦250,000 – ₦500,000', '₦500,000+', 'No preference'];

export default function ProfilePage() {
  const navigate = useNavigate();
  const [skills, setSkills] = useState('');
  const [education, setEducation] = useState('');
  const [interests, setInterests] = useState([]);
  const [experience, setExperience] = useState('Fresh Graduate');
  const [state, setState] = useState('');
  const [nyscStatus, setNyscStatus] = useState('');
  const [salaryExpectation, setSalaryExpectation] = useState('');

  const toggleInterest = (i) =>
    setInterests((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  const handleSubmit = () => {
    const profile = {
      skills: skills.split(',').map((s) => s.trim()).filter(Boolean),
      interests,
      educationLevel: education.trim(),
      experienceLevel: experience,
      state,
      nyscStatus,
      salaryExpectation,
    };
    sessionStorage.setItem('careerProfile', JSON.stringify(profile));
    navigate('/results');
  };

  const inputStyle = {
    width: '100%',
    background: COLORS.surface,
    border: `1px solid ${COLORS.line}`,
    borderRadius: 12,
    padding: '12px 14px',
    fontSize: 15,
    color: COLORS.ink,
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    outline: 'none',
  };

  const selectStyle = { ...inputStyle, appearance: 'none', cursor: 'pointer' };

  const labelStyle = { fontSize: 15, fontWeight: 700, color: COLORS.ink, marginTop: 24, marginBottom: 6, display: 'block' };
  const hintStyle = { fontSize: 12, color: COLORS.inkSoft, marginBottom: 8, display: 'block' };

  return (
    <div style={{ padding: 24, maxWidth: 640, margin: '0 auto' }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.ember, letterSpacing: 2, marginBottom: 8 }}>
        STEP 1 OF 1
      </div>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: COLORS.ink, margin: '0 0 8px' }}>
        Tell us about you
      </h1>
      <p style={{ fontSize: 15, color: COLORS.inkSoft, lineHeight: 1.5, margin: '0 0 8px' }}>
        We'll match you to careers, courses, and opportunities in demand across Nigeria right now.
      </p>

      <label style={labelStyle}>Your skills</label>
      <span style={hintStyle}>Separate with commas — e.g. Excel, Communication, Figma</span>
      <textarea
        style={{ ...inputStyle, minHeight: 60, resize: 'vertical' }}
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
        placeholder="e.g. Excel, Public Speaking, Photoshop"
      />

      <label style={labelStyle}>Educational background</label>
      <input
        style={inputStyle}
        value={education}
        onChange={(e) => setEducation(e.target.value)}
        placeholder="e.g. BSc Computer Science"
      />

      <label style={labelStyle}>What are you interested in?</label>
      <span style={hintStyle}>Pick as many as apply</span>
      <div>
        {INTEREST_OPTIONS.map((opt) => (
          <Chip key={opt} label={opt} active={interests.includes(opt)} color={COLORS.ember} onClick={() => toggleInterest(opt)} />
        ))}
      </div>

      <label style={labelStyle}>Experience level</label>
      <div>
        {EXPERIENCE_OPTIONS.map((opt) => (
          <Chip key={opt} label={opt} active={experience === opt} color={COLORS.green} onClick={() => setExperience(opt)} />
        ))}
      </div>

      <label style={labelStyle}>NYSC status</label>
      <div>
        {NYSC_OPTIONS.map((opt) => (
          <Chip key={opt} label={opt} active={nyscStatus === opt} color={COLORS.green} onClick={() => setNyscStatus(opt)} />
        ))}
      </div>

      <label style={labelStyle}>Preferred location (state)</label>
      <span style={hintStyle}>We'll use this to tailor job search links to your area</span>
      <select style={selectStyle} value={state} onChange={(e) => setState(e.target.value)}>
        <option value="">Any location / Nationwide</option>
        {NIGERIAN_STATES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      <label style={labelStyle}>Salary expectation (monthly)</label>
      <div>
        {SALARY_OPTIONS.map((opt) => (
          <Chip key={opt} label={opt} active={salaryExpectation === opt} color={COLORS.ember} onClick={() => setSalaryExpectation(opt)} />
        ))}
      </div>

      <button
        onClick={handleSubmit}
        style={{
          width: '100%',
          background: COLORS.green,
          color: '#fff',
          border: 'none',
          borderRadius: 12,
          padding: '16px',
          fontSize: 16,
          fontWeight: 800,
          marginTop: 32,
          cursor: 'pointer',
        }}
      >
        Find my career path →
      </button>
    </div>
  );
}
