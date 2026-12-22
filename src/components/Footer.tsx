import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { teacherData } from '../data/teacherData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#10233F] text-[#FAF9F6] border-t border-[#0B182C]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/15">
          {/* Column 1: Faculty Identity */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-serif text-[28px] font-medium tracking-tight text-[#FAF9F6] hover:text-[#E5C98B] transition-colors"
            >
              {teacherData.profile.fullName}
            </Link>
            <p className="mt-2 text-[14px] text-[#D7DFEA]">
              {teacherData.profile.designation}
            </p>
            <p className="mt-1 text-[14px] text-[#B8C5D6]">
              {teacherData.profile.department} · {teacherData.profile.college}
            </p>
            <p className="mt-5 max-w-md text-[14px] leading-relaxed text-[#C9D4E3]">
              {teacherData.profile.philosophy}
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-[12px] font-semibold tracking-[0.06em] uppercase text-[#E5C98B]">
              Portfolio
            </h2>
            <ul className="mt-4 grid grid-cols-2 md:grid-cols-1 gap-2.5 text-[14px]">
              {teacherData.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-[#D7DFEA] hover:text-white transition-colors underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Profiles */}
          <div className="md:col-span-4">
            <h2 className="font-sans text-[12px] font-semibold tracking-[0.06em] uppercase text-[#E5C98B]">
              Contact & Office
            </h2>
            <div className="mt-4 space-y-3 text-[14px] text-[#D7DFEA]">
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 mt-1 shrink-0 text-[#E5C98B]" aria-hidden="true" />
                <a
                  href={`mailto:${teacherData.contact.email.replace(/\[|\]/g, '')}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {teacherData.contact.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-1 shrink-0 text-[#E5C98B]" aria-hidden="true" />
                <div className="space-y-0.5 text-[#C9D4E3]">
                  <p>{teacherData.profile.officeLocation}</p>
                  <p>{teacherData.profile.college}</p>
                  <p>{teacherData.profile.campusCity}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
              {teacherData.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#D7DFEA] hover:text-[#E5C98B] transition-colors"
                >
                  {social.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-[#B8C5D6]">
          <p>
            © {currentYear} {teacherData.profile.fullName}. All rights reserved.
          </p>
          <p className="text-[#9DB0C7]">
            Editable faculty portfolio template · Update details in{' '}
            <span className="font-mono text-[#D7DFEA]">src/data/teacherData.js</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
