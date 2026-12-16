import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';

export function NotFound() {
  return (
    <section className="pt-28 pb-20">
      <Seo title="Page not found | Ganita Chatasali" description="This page is not on the Ganita Chatasali website." />
      <div className="shell max-w-xl">
        <h1 className="text-4xl font-extrabold text-navy-950">Page not found</h1>
        <p className="mt-3 text-navy-600">The address does not match a page on this site.</p>
        <Link to="/" className="mt-6 inline-flex h-11 items-center px-5 rounded-full bg-gold-500 text-navy-950 font-semibold">
          Back to home
        </Link>
      </div>
    </section>
  );
}
