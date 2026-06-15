// jobBoards.js
// Phase 1 "live job listings" — instead of storing job postings (which go
// stale in days), we build search URLs to major Nigerian job boards.
// These are always current because the user lands on a live search.

export function buildJobBoardLinks(career, location = '') {
  const query = encodeURIComponent(career.title);
  const loc = location ? encodeURIComponent(location) : '';

  return [
    {
      name: 'MyJobMag',
      url: career.jobSearchSlug
        ? `https://www.myjobmag.com/jobs-by-title/${career.jobSearchSlug}`
        : `https://www.myjobmag.com/search/jobs?q=${query}`,
    },
    {
      name: 'Jobberman',
      url: `https://www.jobberman.com/jobs?q=${query}${loc ? `&location=${loc}` : ''}`,
    },
    {
      name: 'Indeed Nigeria',
      url: `https://ng.indeed.com/jobs?q=${query}${loc ? `&l=${loc}` : ''}`,
    },
    {
      name: 'LinkedIn',
      url: `https://www.linkedin.com/jobs/search/?keywords=${query}&location=Nigeria`,
    },
    {
      name: 'HotNigerianJobs',
      url: `https://www.hotnigerianjobs.com/search/?q=${query}`,
    },
  ];
}
