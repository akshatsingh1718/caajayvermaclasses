import caFoundation from '@/content/batches/ca-foundation.json';
import caInter1 from '@/content/batches/ca-inter-group1.json';
import caInter2 from '@/content/batches/ca-inter-group2.json';
import cmaFoundation from '@/content/batches/cma-foundation.json';
import cmaInter from '@/content/batches/cma-intermediate.json';
import cmaFinal from '@/content/batches/cma-final.json';
import cseet from '@/content/batches/cseet.json';
import csExecutive from '@/content/batches/cs-executive.json';
import csProfessional from '@/content/batches/cs-professional.json';

/** Row format kept from the Django JSON: [subject, faculty, start date, time, fee]. */
type RawTables = Record<string, string[][]>;

export type Subject = { name: string; faculty: string; starts: string; time: string; fee: number | null };
export type Module = {
  /** Heading exactly as in the source data. */
  title: string;
  /** Short name for the home page picker. */
  label: string;
  subjects: Subject[];
  moduleFee: number | null;
  concession: number | null;
  netFee: number | null;
};
export type Course = {
  slug: string;
  programme: 'CA' | 'CS' | 'CMA';
  name: string;
  labels: string[];
  raw: RawTables;
};

export const programmes = [
  { id: 'CA', name: 'Chartered Accountancy', body: 'ICAI', focus: 'Accounting, taxation and auditing' },
  { id: 'CS', name: 'Company Secretary', body: 'ICSI', focus: 'Corporate law and compliance' },
  { id: 'CMA', name: 'Cost and Management Accountancy', body: 'ICMAI', focus: 'Cost management and financial planning' },
] as const;

export const courses: Course[] = [
  { slug: 'ca-foundation', programme: 'CA', name: 'CA Foundation', labels: ['Morning batch'], raw: caFoundation },
  { slug: 'ca-inter-group1', programme: 'CA', name: 'CA Inter Group 1', labels: ['Group 1'], raw: caInter1 },
  { slug: 'ca-inter-group2', programme: 'CA', name: 'CA Inter Group 2', labels: ['Group 2'], raw: caInter2 },
  { slug: 'cseet', programme: 'CS', name: 'CSEET', labels: ['Morning batch', 'Afternoon batch'], raw: cseet },
  { slug: 'cs-executive', programme: 'CS', name: 'CS Executive', labels: ['Module 1', 'Module 2'], raw: csExecutive },
  { slug: 'cs-professional', programme: 'CS', name: 'CS Professional', labels: ['Module 1', 'Module 2', 'Module 3'], raw: csProfessional },
  { slug: 'cma-foundation', programme: 'CMA', name: 'CMA Foundation', labels: ['Foundation'], raw: cmaFoundation },
  { slug: 'cma-intermediate', programme: 'CMA', name: 'CMA Intermediate', labels: ['Group 1', 'Group 2'], raw: cmaInter },
  { slug: 'cma-final', programme: 'CMA', name: 'CMA Final', labels: ['Final'], raw: cmaFinal },
];

const amount = (s: string) => {
  const digits = s.replace(/\D/g, '');
  return digits ? Number(digits) : null;
};

/** Text is passed through exactly as written in the JSON. Only fees are parsed, to print them as ₹. */
export function getModules(course: Course): Module[] {
  return Object.entries(course.raw).map(([title, rows], i) => {
    const total = (label: string) => {
      const row = rows.find((r) => !r[0] && r[3].startsWith(label));
      return row ? amount(row[4]) : null;
    };
    return {
      title,
      label: course.labels[i],
      subjects: rows
        .filter((r) => r[0])
        .map(([name, faculty, starts, time, fee]) => ({ name, faculty, starts, time, fee: amount(fee) })),
      moduleFee: total('MODULE FEES'),
      concession: total('CONCESSION'),
      netFee: total('NET FEES'),
    };
  });
}

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;
