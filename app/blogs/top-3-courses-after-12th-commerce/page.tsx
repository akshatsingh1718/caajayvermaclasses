import type { Metadata } from 'next';
import { Button, Reveal } from '@/components/motion';
import { PageHeader } from '@/components/page-header';
import { blogs } from '@/lib/content';
import { whatsapp } from '@/lib/site';

const post = blogs[0];
export const metadata: Metadata = { title: post.title, description: post.summary };

const courses = [
  {
    name: 'Chartered Accountancy (CA)', short: 'CA', body: 'ICAI',
    why: [
      ['Global recognition', 'CA professionals are in demand worldwide.'],
      ['High earning potential', 'CAs earn lucrative salaries, starting from ₹8-15 LPA in top firms.'],
      ['Multiple career paths', 'Work in finance, tax, auditing, or start your own firm.'],
      ['Corporate and government demand', 'Big companies, banks, and government departments hire CAs.'],
    ],
    steps: [
      ['CA Foundation (4 months)', 'Entry-level exam after 12th Commerce with subjects like Accounting, Business Laws, Mathematics, and Economics.'],
      ['CA Intermediate (8 months)', 'Advanced subjects in two groups covering Accounting, Corporate Laws, Taxation, Auditing, and Financial Management.'],
      ['Articleship (3 years)', 'Practical training under a practicing CA gaining hands-on experience.'],
      ['CA Final (6 months)', 'Final level with advanced subjects like Financial Reporting, Strategic Management, and Tax Laws.'],
    ],
    careers: 'Chartered Accountant in Big 4 firms, Tax Consultant, Auditor, Chief Financial Officer (CFO), Forensic Accountant',
    salary: '₹8-25 LPA',
  },
  {
    name: 'Company Secretary (CS)', short: 'CS', body: 'ICSI',
    why: [
      ['High demand', 'Every company requires a CS to handle legal matters.'],
      ['Government and corporate jobs', 'CS professionals can work in both sectors.'],
      ['Leadership roles', 'A CS holds a key position in company management.'],
      ['Entrepreneurship', 'You can start your own consultancy.'],
    ],
    steps: [
      ['CS Executive Entrance Test (CSEET)', 'Entry-level exam covering Business Communication, Legal Aptitude, Economics, and Current Affairs.'],
      ['CS Executive (9 months)', 'Two groups covering Company Law, Corporate Accounting, Securities Laws, and Tax Laws.'],
      ['CS Professional (9 months)', 'Advanced subjects on Governance, Tax Laws, Drafting, and Secretarial Audit.'],
      ['21-month internship', 'Mandatory practical training in a company.'],
    ],
    careers: 'Company Secretary, Legal Advisor, Corporate Law Consultant, Chief Compliance Officer, Private Practice',
    salary: '₹6-20 LPA',
  },
  {
    name: 'Cost and Management Accountant (CMA)', short: 'CMA', body: 'ICMAI',
    why: [
      ['High earning potential', 'CMA professionals earn well in India and abroad.'],
      ['Opportunities in MNCs', 'CMAs play a key role in financial planning.'],
      ['International recognition', 'Indian CMA is equivalent to US CMA in many aspects.'],
      ['Versatile career options', 'Work in finance, risk management, and cost auditing.'],
    ],
    steps: [
      ['CMA Foundation', 'Entry-level exam covering Economics, Accounting, Laws, and Mathematics.'],
      ['CMA Intermediate', 'Two groups covering Financial Accounting, Laws, Cost Accounting, and Taxation.'],
      ['CMA Final', 'Advanced subjects on Corporate Laws, Strategic Cost Management, and Tax Laws.'],
      ['Practical training (3 years)', 'Mandatory work experience in accounting and finance.'],
    ],
    careers: 'Cost Accountant, Financial Analyst, Risk Manager, Chief Financial Officer (CFO), Management Consultant',
    salary: '₹7-22 LPA',
  },
];

const comparison = [
  ['Conducting body', 'ICAI', 'ICSI', 'ICMAI'],
  ['Duration', '4-5 years', '3-4 years', '3-4 years'],
  ['Main focus', 'Accounting, taxation, auditing', 'Corporate law, compliance', 'Cost management, financial planning'],
  ['Career paths', 'Auditor, Tax Consultant, CFO', 'Legal Advisor, Compliance Officer', 'Cost Accountant, Risk Analyst'],
  ['Starting salary', '₹8-12 LPA', '₹6-10 LPA', '₹7-12 LPA'],
];

export default function Post() {
  return (
    <article>
      <PageHeader title={post.title}><p>By {post.author}</p></PageHeader>
      <div className="wrap py-section">
        <div className="max-w-prose space-y-5">
          <p className="text-lg">
            After completing 12th commerce, students often wonder which course to choose for a stable and rewarding career.
            The right course can open doors to high-paying jobs, entrepreneurship, and global opportunities.
          </p>
          <p>
            Three professional courses stand out for their high demand, financial stability, and career growth potential:
          </p>
          <ul className="list-disc space-y-1 pl-5 marker:text-navy">
            <li>Chartered Accountancy (CA): the ultimate financial expert</li>
            <li>Company Secretary (CS): the corporate legal strategist</li>
            <li>Cost and Management Accountant (CMA): the finance and costing expert</li>
          </ul>
        </div>

        {courses.map((c) => (
          <section key={c.short} className="mt-16 border-t-2 border-ink pt-8">
            <h2 className="text-2xl">{c.name}</h2>
            <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <h3 className="text-xl font-bold text-navy">Why choose {c.short}?</h3>
                <ul className="mt-4 space-y-3">
                  {c.why.map(([t, d]) => <li key={t}><strong className="font-semibold">{t}.</strong> {d}</li>)}
                </ul>
                <h3 className="mt-8 text-xl font-bold text-navy">Career opportunities</h3>
                <p className="mt-3">{c.careers}.</p>
                <p className="mt-2"><strong className="font-semibold">Salary range:</strong> {c.salary}, depending on experience.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-navy">Course structure ({c.body})</h3>
                <ol className="mt-4 list-decimal space-y-4 pl-6 marker:font-bold marker:text-navy">
                  {c.steps.map(([t, d]) => (
                    <li key={t} className="pl-1"><strong className="font-semibold">{t}</strong><p className="text-muted">{d}</p></li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        ))}

        <Reveal className="mt-16 border-t-2 border-ink pt-8">
          <h2 id="compare" className="text-2xl">CA, CS and CMA compared</h2>
          <div tabIndex={0} role="region" aria-labelledby="compare" className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[42rem] text-left">
              <thead>
                <tr className="border-b-2 border-ink">
                  <td className="py-3 pr-6" />
                  {['CA', 'CS', 'CMA'].map((h) => <th key={h} scope="col" className="py-3 pr-6 text-lg">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {comparison.map(([label, ...cells]) => (
                  <tr key={label} className="border-b border-line align-top">
                    <th scope="row" className="py-3 pr-6 font-semibold">{label}</th>
                    {cells.map((cell, i) => <td key={i} className="py-3 pr-6">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal className="mt-16 max-w-prose space-y-4">
          <h2 className="text-2xl">Which course should you choose?</h2>
          <ul className="space-y-2">
            <li><strong className="font-semibold">CA</strong> if you are strong in numbers, taxation, and auditing.</li>
            <li><strong className="font-semibold">CS</strong> if you are interested in corporate law and governance.</li>
            <li><strong className="font-semibold">CMA</strong> if you like finance, cost control, and strategy.</li>
          </ul>
          <p>
            If you are still confused, you can start with CA Foundation, CS Foundation, or CMA Foundation and decide based
            on your performance and interest.
          </p>
          <p>
            All three offer excellent career opportunities in finance, law, and management. The best course for you
            depends on your interests, strengths, and career goals.
          </p>
          <div className="pt-3"><Button href={whatsapp('Hi, I need help choosing between CA, CS and CMA.')} variant="navy">Ask us which one suits you</Button></div>
        </Reveal>
      </div>
    </article>
  );
}
