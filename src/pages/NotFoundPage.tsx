import { Link } from 'react-router-dom';
import { teacherData } from '../data/teacherData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFoundPage() {
  useDocumentMeta('Page Not Found', `Page not found on ${teacherData.profile.fullName}'s portfolio.`);

  return (
    <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-24 text-center">
      <p className="font-mono text-[13px] text-[#8A6421]">404</p>
      <h1 className="mt-3 font-serif text-[40px] sm:text-[48px] font-medium text-[#10233F]">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md mx-auto text-[15.5px] text-[#34445B]">
        The requested page could not be located. Return to the faculty homepage to continue browsing.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center justify-center bg-[#10233F] text-[#FAF9F6] px-6 py-3 text-[14px] font-medium rounded-sm hover:bg-[#1D3557] transition-colors"
      >
        Return Home
      </Link>
    </section>
  );
}
