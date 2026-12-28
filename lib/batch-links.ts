// Kept apart from lib/batches.ts so the navbar does not pull timetable data into the browser.
export const batchLinks = [
  {
    programme: 'CA',
    name: 'Chartered Accountancy',
    items: [
      { href: '/batch/ca-foundation', label: 'CA Foundation' },
      { href: '/batch/ca-inter-group1', label: 'CA Inter Group 1' },
      { href: '/batch/ca-inter-group2', label: 'CA Inter Group 2' },
    ],
  },
  {
    programme: 'CS',
    name: 'Company Secretary',
    items: [
      { href: '/batch/cseet', label: 'CSEET' },
      { href: '/batch/cs-executive', label: 'CS Executive' },
      { href: '/batch/cs-professional', label: 'CS Professional' },
    ],
  },
  {
    programme: 'CMA',
    name: 'Cost and Management Accountancy',
    items: [
      { href: '/batch/cma-foundation', label: 'CMA Foundation' },
      { href: '/batch/cma-intermediate', label: 'CMA Intermediate' },
      { href: '/batch/cma-final', label: 'CMA Final' },
    ],
  },
];
