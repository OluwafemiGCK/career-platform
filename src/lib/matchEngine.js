import { careers } from '../data/careers.js';
import { opportunities } from '../data/opportunities.js';

function norm(s) {
  return (s || '').toLowerCase().trim();
}

// Parse a salary range string like "150,000–350,000" into [min, max] numbers.
function parseSalaryRange(rangeStr) {
  const nums = (rangeStr || '').match(/[\d,]+/g);
  if (!nums || nums.length === 0) return [0, Infinity];
  const parsed = nums.map((n) => parseInt(n.replace(/,/g, ''), 10));
  if (parsed.length === 1) return [parsed[0], Infinity];
  return [parsed[0], parsed[1]];
}

// Map a salary expectation chip label to a [min, max] band.
function parseExpectationBand(expectation) {
  switch (expectation) {
    case 'Under ₦100,000':
      return [0, 100000];
    case '₦100,000 – ₦250,000':
      return [100000, 250000];
    case '₦250,000 – ₦500,000':
      return [250000, 500000];
    case '₦500,000+':
      return [500000, Infinity];
    default:
      return null; // "No preference" or unset — no filter
  }
}

function rangesOverlap([aMin, aMax], [bMin, bMax]) {
  return aMin <= bMax && bMin <= aMax;
}

export function matchCareers(profile, limit = 8) {
  const userSkills = (profile.skills || []).map(norm);
  const userInterests = (profile.interests || []).map(norm);
  const expectationBand = parseExpectationBand(profile.salaryExpectation);

  return careers
    .map((career) => {
      let score = 0;
      const reasons = [];

      // Interest match (highest weight)
      const interestMatches = career.matchingInterests.filter((i) =>
        userInterests.includes(norm(i))
      );
      score += interestMatches.length * 3;
      if (interestMatches.length) {
        reasons.push(`Matches your interest in ${interestMatches.join(', ')}`);
      }

      // Skill match
      const skillMatches = career.requiredSkills.filter((s) =>
        userSkills.some((us) => norm(s).includes(us) || us.includes(norm(s)))
      );
      score += skillMatches.length * 2;
      if (skillMatches.length) {
        reasons.push(`You already have: ${skillMatches.join(', ')}`);
      }

      // Education match
      const eduMatch = career.educationLevel.some(
        (e) =>
          norm(e).includes(norm(profile.educationLevel)) ||
          norm(profile.educationLevel).includes(norm(e))
      );
      if (eduMatch && profile.educationLevel) {
        score += 2;
        reasons.push('Fits your educational background');
      }

      // Demand boost
      if (career.demandLevel === 'Very High') score += 1.5;
      else if (career.demandLevel === 'High') score += 1;

      // Salary expectation match (entry-level band)
      if (expectationBand) {
        const entryBand = parseSalaryRange(career.salary.entry);
        if (rangesOverlap(entryBand, expectationBand)) {
          score += 1.5;
          reasons.push('Entry-level salary matches your expectation');
        }
      }

      // Experience level nudge: students/fresh grads get a small boost for
      // careers that explicitly support "Any degree" or internship-friendly paths
      if (
        (profile.experienceLevel === 'Student' || profile.experienceLevel === 'Fresh Graduate') &&
        career.educationLevel.some((e) => norm(e).includes('any degree'))
      ) {
        score += 0.5;
      }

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
