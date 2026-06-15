import { careers } from '../data/careers.js';
import { opportunities } from '../data/opportunities.js';

function norm(s) {
  return (s || '').toLowerCase().trim();
}

export function matchCareers(profile, limit = 8) {
  const userSkills = (profile.skills || []).map(norm);
  const userInterests = (profile.interests || []).map(norm);

  return careers
    .map((career) => {
      let score = 0;
      const reasons = [];

      const interestMatches = career.matchingInterests.filter((i) =>
        userInterests.includes(norm(i))
      );
      score += interestMatches.length * 3;
      if (interestMatches.length) {
        reasons.push(`Matches your interest in ${interestMatches.join(', ')}`);
      }

      const skillMatches = career.requiredSkills.filter((s) =>
        userSkills.some((us) => norm(s).includes(us) || us.includes(norm(s)))
      );
      score += skillMatches.length * 2;
      if (skillMatches.length) {
        reasons.push(`You already have: ${skillMatches.join(', ')}`);
      }

      const eduMatch = career.educationLevel.some(
        (e) =>
          norm(e).includes(norm(profile.educationLevel)) ||
          norm(profile.educationLevel).includes(norm(e))
      );
      if (eduMatch && profile.educationLevel) {
        score += 2;
        reasons.push('Fits your educational background');
      }

      if (career.demandLevel === 'Very High') score += 1.5;
      else if (career.demandLevel === 'High') score += 1;

      return { ...career, _score: score, _reasons: reasons };
    })
    .sort((a, b) => b._score - a._score)
    .slice(0, limit);
}

export function getOpportunitiesForCareer(careerId) {
  return opportunities.filter((o) => o.linkedCareers.includes(careerId));
}

export function getCareerById(id) {
  return careers.find((c) => c.id === id);
}
