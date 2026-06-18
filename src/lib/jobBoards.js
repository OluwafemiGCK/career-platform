// jobBoards.js
// "Live job listings" — instead of storing job postings (which go stale in
// days), build search URLs to major Nigerian job boards, optionally filtered
// by the user's preferred state/city. Always current at click-time.

export function buildJobBoardLinks(career, location = '') {
  const query = encodeURIComponent(career.title);
  const loc = location ? encodeURIComponent(location) : '';

  // Indeed/LinkedIn expect "Lagos, Nigeria" style locations
  const locFull = location ? encodeURIComponent(`${location}, Nigeria`) : 'Nigeria';

  return [
    {
      name: 'MyJobMag',
      url: career.jobSearchSlug
        ? `https://www.myjobmag.com/jobs-by-title/${career.jobSearchSlug}${loc ? `?location=${loc}` : ''}`
        : `https://www.myjobmag.com/search/jobs?q=${query}${loc ? `&location=${loc}` : ''}`,
    },
    {
      name: 'Jobberman',
      url: `https://www.jobberman.com/jobs?q=${query}${loc ? `&location=${loc}` : ''}`,
    },
    {
      name: 'Indeed Nigeria',
      url: `https://ng.indeed.com/jobs?q=${query}&l=${locFull}`,
    },
    {
      name: 'LinkedIn',
      url: `https://www.linkedin.com/jobs/search/?keywords=${query}&location=${locFull}`,
    },
    {
      name: 'HotNigerianJobs',
      url: `https://www.hotnigerianjobs.com/search/?q=${query}`,
    },
  ];
}
