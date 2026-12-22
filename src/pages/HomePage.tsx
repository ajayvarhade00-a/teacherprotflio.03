import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { teacherData } from '../data/teacherData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import EditorialImage from '../components/EditorialImage';
import SectionHeading from '../components/SectionHeading';
import SectionReveal from '../components/SectionReveal';

export default function HomePage() {
  useDocumentMeta(
    undefined,
    `${teacherData.profile.fullName} — ${teacherData.profile.designation}, ${teacherData.profile.department}, ${teacherData.profile.college}.`
  );

  const featuredPublications = teacherData.publications
    .filter((pub) => pub.featured)
    .slice(0, 3);

  return (
    <div>
      {/* 1. Split Hero Section */}
      <section className="bg-[#FFFFFF] border-b border-[#E4DFD4]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-10 sm:py-12 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
            {/* Left Typographic Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-[13px] font-medium text-[#8A6421] tracking-[0.04em]">
                {teacherData.profile.designation}
                <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                  ·
                </span>
                {teacherData.profile.department}
              </p>

              <h1 className="mt-3.5 font-serif text-[clamp(2.55rem,4.8vw,4rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#10233F]">
                {teacherData.profile.fullName}
              </h1>

              <p className="mt-2.5 font-serif text-[21px] sm:text-[23px] text-[#34445B]">
                {teacherData.profile.college}
              </p>

              <p className="mt-5 max-w-xl text-[16px] leading-[1.68] text-[#34445B]">
                {teacherData.profile.tagline}
              </p>

              {/* Single Primary Action + Quiet Secondary Link */}
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 bg-[#10233F] text-[#FAF9F6] px-6 py-3 text-[14px] font-medium rounded-sm hover:bg-[#1D3557] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A6421]"
                >
                  <span>Explore Profile</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/research"
                  className="inline-flex items-center gap-1.5 py-2 text-[14px] font-medium text-[#10233F] border-b border-[#B28636] hover:text-[#8A6421] transition-colors whitespace-nowrap shrink-0"
                >
                  View Publications
                </Link>
              </div>
            </div>

            {/* Right Portrait Column */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[340px] lg:h-[460px] lg:max-h-[460px] border border-[#E4DFD4] bg-[#ECE8DF] p-2">
                <EditorialImage
                  src={teacherData.profile.portrait}
                  alt={teacherData.profile.portraitAlt}
                  fallbackLabel={teacherData.profile.fullName}
                  loading="eager"
                  containerClassName="h-full w-full aspect-[3/4] lg:aspect-auto"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="mt-2 text-[12px] text-[#5F6E82] italic font-serif">
                {teacherData.profile.portraitCaption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Statistics Row */}
      <section aria-label="Academic statistics" className="bg-[#FAF9F6] border-b border-[#E4DFD4]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-8 sm:py-9">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {teacherData.statistics.map((stat) => (
              <div key={stat.label} className="space-y-1.5">
                <p className="font-serif text-[34px] sm:text-[40px] font-medium leading-none text-[#10233F] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-[14px] font-semibold text-[#10233F] pt-1">
                  {stat.label}
                </p>
                <p className="text-[12.5px] text-[#5F6E82]">{stat.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Academic Philosophy Pull Quote */}
      <SectionReveal>
        <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-22">
          <div className="mx-auto max-w-3xl text-center border-y border-[#E4DFD4] py-12 sm:py-14 px-4">
            <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#8A6421] mb-4">
              Academic Philosophy
            </p>
            <blockquote className="font-serif text-[clamp(1.5rem,2.6vw,2.05rem)] italic leading-[1.45] text-[#10233F]">
              “{teacherData.profile.philosophy}”
            </blockquote>
            <p className="mt-5 text-[13px] text-[#5F6E82]">
              {teacherData.profile.fullName}
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              {teacherData.profile.department}
            </p>
          </div>
        </section>
      </SectionReveal>

      {/* 4. Featured Research & Publications */}
      <SectionReveal>
        <section className="bg-[#FFFFFF] border-y border-[#E4DFD4]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-20">
            <SectionHeading
              kicker="Scholarship"
              title="Featured Research & Publications"
              description="Selected peer-reviewed papers, conference proceedings, and monographs. All records are editable in src/data/teacherData.js."
              actionLabel="All publications"
              actionTo="/research"
            />

            <div className="mt-8 divide-y divide-[#E4DFD4]">
              {featuredPublications.map((pub, index) => (
                <article
                  key={pub.id}
                  className="py-7 first:pt-2 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                >
                  <div className="md:col-span-2 text-[13px] text-[#5F6E82] font-mono tabular-nums pt-1">
                    {String(index + 1).padStart(2, '0')} / {pub.year}
                  </div>
                  <div className="md:col-span-8">
                    <p className="text-[12.5px] font-medium text-[#8A6421]">
                      {pub.type}
                      <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                        ·
                      </span>
                      <span className="text-[#5F6E82] font-normal">{pub.venue}</span>
                    </p>
                    <h3 className="mt-1.5 font-serif text-[24px] font-medium leading-[1.25] text-[#10233F]">
                      {pub.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#34445B]">
                      {pub.abstract}
                    </p>
                    <p className="mt-2.5 text-[13px] text-[#5F6E82]">
                      {pub.authors}
                      <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                        ·
                      </span>
                      <span className="font-mono text-[12px]">DOI: {pub.doi}</span>
                    </p>
                  </div>
                  <div className="md:col-span-2 flex md:justify-end pt-1">
                    <Link
                      to="/research"
                      className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#10233F] hover:text-[#8A6421] whitespace-nowrap shrink-0 transition-colors"
                    >
                      Details
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* 5. Latest Announcements */}
      <SectionReveal>
        <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-20">
          <SectionHeading
            kicker="Updates"
            title="Latest Announcements"
            description="Recent course notices, upcoming seminars, and scholarly announcements for students and colleagues."
            actionLabel="Teaching & courses"
            actionTo="/teaching"
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {teacherData.announcements.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between border border-[#E4DFD4] bg-[#FFFFFF] p-7 transition-colors duration-200 hover:border-[#CEC7B7]"
              >
                <div>
                  <p className="text-[12.5px] text-[#5F6E82]">
                    <span className="font-medium text-[#8A6421]">{item.category}</span>
                    <span aria-hidden="true" className="mx-2 text-[#C4BCAA]">
                      ·
                    </span>
                    <span className="tabular-nums">{item.date}</span>
                  </p>
                  <h3 className="mt-3 font-serif text-[22px] font-medium leading-[1.25] text-[#10233F]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#34445B]">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#ECE7DC]">
                  <Link
                    to={item.linkTo}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#10233F] hover:text-[#8A6421] transition-colors"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </SectionReveal>

      {/* 6. Correspondence & Social Band */}
      <SectionReveal>
        <section className="bg-[#F3F0EA] border-t border-[#E4DFD4]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-14 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#8A6421]">
                  Correspondence
                </p>
                <h2 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.35rem)] font-medium leading-[1.15] text-[#10233F]">
                  Office Hours, Advising & Academic Inquiries
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#34445B] max-w-2xl">
                  For student advising, research collaboration, invited lectures, or departmental correspondence, please reach out during office hours ({teacherData.profile.officeHours}) or via the contact form.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px]">
                  {teacherData.socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#10233F] hover:text-[#8A6421] font-medium transition-colors"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end items-start sm:items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-[#10233F] text-[#FAF9F6] px-6 py-3 text-[14px] font-medium rounded-sm hover:bg-[#1D3557] transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Office</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </SectionReveal>
    </div>
  );
}
