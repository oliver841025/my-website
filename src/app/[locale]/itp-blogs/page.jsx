'use client';
import { Link } from '@/i18n/routing';
import PageTitle from '@/components/PageTitle';

const hypercinemaWeeks = [
  {week: 'week-00', title: 'Film Review'},
  { week: 'week-01', title: 'Turns Out, I Have Ears' },
  { week: 'week-02', title: 'Urban Sound Hunter' },
  { week: 'week-03', title: `doo doo loo doo, da-da-da. Let's make some noise` },
  { week: 'week-04', title: '' },
  { week: 'week-05', title: '' },
  { week: 'week-06', title: '' },
  { week: 'week-07', title: '' },
  { week: 'week-08', title: 'Beef, Fish, Potato' },
  { week: 'week-09', title: 'What is interactivity to me?' },
  { week: 'week-10', title: '' },
];
const pcomWeeks = [
  {
    week: 'week-01',
    title: 'Learned how to use wire cutters safely without cutting myself',
  },
  {
    week: 'week-02',
    title: 'One wrong resistor made me question my entire life',
  },
  {
    week: 'week-03',
    title: `doo doo loo doo, da-da-da. Let's make some noise`,
  },
  {
    week: 'week-04',
    title: 'Component Specifications and Oscilloscope Practice',
  },
  {
    week: 'week-05',
    title: 'Midterm Project — Crying Statue',
  },
  {
    week: 'week-06',
    title: 'Mid term project - Crying statue - documentation',
  },
  {
    week: 'week-07',
    title: 'Mid term project - Crying statue',
  },
  {
    week: 'week-08',
    title: 'The Mystery of Communication',
  },
  {
    week: 'week-09',
    title: 'Final Project — Self-made instrument',
  },
  {
    week: 'week-10',
    title: 'Motor-gascar: The Motor Adventure',
  },
  {
    week: 'week-11',
    title: 'Final Project — Self-made instrument discussion',
  },
  {
    week: 'week-12',
    title: 'Final Project — Self-made instrument usertest',
  },
  {
    week: 'week-13',
    title: 'Final Project — Self-made instrument playtest',
  },
  {
    week: 'week-14',
    title: 'Let us rock on the class',
  },
];

export default function ItpBlogsPage() {
  return (
    <>
      <PageTitle />
      <section className="mx-auto w-full max-w-3xl py-8">
        <h3 className="text-2xl font-bold">Hypercinema</h3>
        <ul className="mt-4 list-disc pl-6">
          {hypercinemaWeeks.map(({ week, title }) => (
            <li key={week}>
              <Link href={`/itp-blogs/hypercinema/${week}`} className="text-blue-600">
                {week} {title && `${title}`}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="mx-auto w-full max-w-3xl py-8">
        <h3 className="text-2xl font-bold">Physical Computing</h3>
        <ul className="mt-4 list-disc pl-6">
          {pcomWeeks.map(({ week, title }) => (
            <li key={week}>
              <Link href={`/itp-blogs/pcom/${week}`} className="text-blue-600" aria-label={`${week} ${title}`}>
                {week} {title && `${title}`}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
