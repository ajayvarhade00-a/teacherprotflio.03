import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { teacherData } from '../data/teacherData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import PageHeader from '../components/PageHeader';
import EditorialImage from '../components/EditorialImage';
import SectionHeading from '../components/SectionHeading';
import SectionReveal from '../components/SectionReveal';

export default function AboutPage() {
  useDocumentMeta(
    'About Me',
    `Detailed professional biography, academic profile, teaching philosophy, and areas of expertise for ${teacherData.profile.fullName}.`
  );

  return (
    <div>
      <PageHeader
        kicker="Biography & Profile"
        title="About Me"
        description={`Academic biography, scholarly orientation, and institutional profile at ${teacherData.profile.college}.`}
        meta={`${teacherData.profile.designation} · ${teacherData.profile.department} · ${teacherData.profile.campusCity}`}
      />

      {/* Main Biography + Academic Profile Ledger */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrative Column (70%) */}
          <div className="lg:col-span-8 max-w-[68ch]">
            <h2 className="font-serif text-[28px] sm:text-[32px] font-medium leading-[1.2] text-[#10233F]">
              Professional Biography
            </h2>

            <p className="mt-6 text-[16.5px] leading-[1.82] text-[#1F3047] editorial-dropcap">
              {teacherData.profile.biographyLead}
            </p>

            <div className="mt-5 space-y-5 text-[16px] leading-[1.8] text-[#34445B]">
              {teacherData.profile.biographyParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Teaching Philosophy */}
            <div className="mt-12 pt-10 border-t border-[#E4DFD4]">
              <h2 className="font-serif text-[28px] font-medium text-[#10233F]">
                Teaching Philosophy
              </h2>
              <blockquote className="mt-5 py-6 border-y border-[#E4DFD4] font-serif text-[22px] sm:text-[24px] italic leading-[1.45] text-[#10233F]">
                “{teacherData.profile.philosophy}”
              </blockquote>
            </div>
          </div>

          {/* Personal Academic Profile Ledger (30%) */}
          <aside className="lg:col-span-4 border border-[#E4DFD4] bg-[#FFFFFF] p-6 sm:p-7">
            <h2 className="font-serif text-[22px] font-medium text-[#10233F] pb-4 border-b border-[#E4DFD4]">
              Academic Profile
            </h2>
            <dl className="divide-y divide-[#ECE7DC]">
              {teacherData.profile.personalProfile.map((entry) => (
                <div key={entry.label} className="py-3.5">
                  <dt className="text-[12px] font-semibold tracking-[0.05em] uppercase text-[#5F6E82]">
                    {entry.label}
                  </dt>
                  <dd className="mt-1 text-[14.5px] text-[#10233F] font-medium">
                    {entry.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 pt-5 border-t border-[#E4DFD4]">
              <Link
                to="/education"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#10233F] hover:text-[#8A6421] transition-colors"
              >
                <span>Education & Experience</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Architectural Atmosphere Image */}
      <SectionReveal>
        <section className="mx-auto max-w-[1200px] px-5 sm:px-8 pb-16 sm:pb-20">
          <figure>
            <EditorialImage
              src={teacherData.media.campusHero}
              alt={teacherData.media.campusHeroAlt}
              fallbackLabel={teacherData.profile.college}
              containerClassName="aspect-[16/8] sm:aspect-[16/7] border border-[#E4DFD4]"
            />
            <figcaption className="mt-2.5 text-[12.5px] font-serif italic text-[#5F6E82]">
              Fig. 1 — {teacherData.profile.college} courtyard placeholder photograph (update media.campusHero in src/data/teacherData.js).
            </figcaption>
          </figure>
        </section>
      </SectionReveal>

      {/* Academic Journey */}
      <SectionReveal>
        <section className="bg-[#FFFFFF] border-y border-[#E4DFD4]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-20">
            <SectionHeading
              kicker="Progression"
              title="Academic Journey"
              description="Key stages shaping teaching practice, scholarly direction, and institutional service."
            />

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              {teacherData.profile.academicJourney.map((stage, idx) => (
                <article
                  key={stage.title}
                  className="pt-6 border-t border-[#CEC7B7] flex flex-col"
                >
                  <p className="font-mono text-[12.5px] text-[#8A6421] tabular-nums">
                    {String(idx + 1).padStart(2, '0')} · {stage.period}
                  </p>
                  <h3 className="mt-3 font-serif text-[23px] font-medium leading-[1.25] text-[#10233F]">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#34445B]">
                    {stage.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* Areas of Expertise & Professional Interests */}
      <SectionReveal>
        <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                kicker="Disciplines"
                title="Areas of Expertise"
              />
              <div className="mt-6 divide-y divide-[#E4DFD4]">
                {teacherData.profile.areasOfExpertise.map((area, index) => (
                  <div key={area.title} className="py-5 grid grid-cols-12 gap-4">
                    <span className="col-span-2 sm:col-span-1 font-mono text-[12.5px] text-[#8A6421] pt-1 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="col-span-10 sm:col-span-11">
                      <h3 className="font-serif text-[22px] font-medium text-[#10233F]">
                        {area.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#34445B]">
                        {area.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <SectionHeading
                kicker="Inquiry"
                title="Professional Interests"
              />
              <ul className="mt-6 divide-y divide-[#E4DFD4] border-b border-[#E4DFD4]">
                {teacherData.profile.professionalInterests.map((interest) => (
                  <li
                    key={interest}
                    className="py-3.5 text-[15px] text-[#1F3047] flex items-center justify-between gap-4"
                  >
                    <span>{interest}</span>
                    <span aria-hidden="true" className="text-[#B28636] text-sm">
                      —
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </SectionReveal>
    </div>
  );
}
