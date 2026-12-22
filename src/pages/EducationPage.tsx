import { teacherData } from '../data/teacherData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import SectionReveal from '../components/SectionReveal';

export default function EducationPage() {
  useDocumentMeta(
    'Education & Experience',
    `Educational qualifications, academic timeline, and teaching appointments of ${teacherData.profile.fullName}.`
  );

  const currentRole = teacherData.experience[0];

  return (
    <div>
      <PageHeader
        kicker="Credentials & Tenure"
        title="Education & Experience"
        description="A chronological record of academic degrees, specializations, prior institutional appointments, and current faculty designation."
        meta={`Current Designation: ${teacherData.profile.designation} · ${teacherData.profile.college}`}
      />

      {/* Current Designation Highlight Band */}
      {currentRole && (
        <section className="bg-[#FAF9F6] border-b border-[#E4DFD4]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-10 sm:py-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-3">
                <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#8A6421]">
                  Current Appointment
                </p>
                <p className="mt-1.5 font-mono text-[13px] text-[#5F6E82] tabular-nums">
                  {currentRole.period}
                </p>
              </div>
              <div className="md:col-span-9">
                <h2 className="font-serif text-[28px] font-medium leading-[1.2] text-[#10233F]">
                  {currentRole.role}
                </h2>
                <p className="mt-1 text-[15px] font-medium text-[#34445B]">
                  {currentRole.department}
                  <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                    ·
                  </span>
                  {currentRole.institution}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#34445B] max-w-2xl">
                  {currentRole.description}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Educational Qualifications */}
      <SectionReveal>
        <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-20">
          <SectionHeading
            kicker="Academic Degrees"
            title="Educational Qualifications"
            description="Degrees, specializations, awarding universities, and passing years."
          />

          <div className="mt-8 divide-y divide-[#E4DFD4] border-b border-[#E4DFD4]">
            {teacherData.education.map((edu) => (
              <article
                key={edu.id}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-2">
                  <p className="font-mono text-[15px] font-medium text-[#8A6421] tabular-nums">
                    {edu.year}
                  </p>
                  <p className="mt-1 text-[12.5px] text-[#5F6E82]">{edu.location}</p>
                </div>
                <div className="md:col-span-10">
                  <h3 className="font-serif text-[26px] font-medium leading-[1.2] text-[#10233F]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 text-[15px] text-[#34445B]">
                    <span className="font-medium text-[#10233F]">{edu.university}</span>
                    <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                      ·
                    </span>
                    {edu.specialization}
                  </p>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#34445B]">
                    <span className="font-medium text-[#10233F]">Thesis / Focus:</span>{' '}
                    {edu.thesis}
                  </p>
                  {edu.honors && (
                    <p className="mt-1.5 text-[13.5px] text-[#5F6E82]">
                      <span className="font-medium text-[#34445B]">Distinction:</span>{' '}
                      {edu.honors}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </SectionReveal>

      {/* Teaching Experience Visual Timeline */}
      <SectionReveal>
        <section className="bg-[#FFFFFF] border-t border-[#E4DFD4]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-20">
            <SectionHeading
              kicker="Career Timeline"
              title="Teaching & Academic Experience"
              description="Chronological progression across current and previous academic institutions."
            />

            <div className="mt-12 relative">
              {/* Hairline vertical timeline spine on desktop */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute left-[22%] top-2 bottom-2 w-px bg-[#DED8CA]"
              />

              <ol className="space-y-12">
                {teacherData.experience.map((exp, index) => (
                  <li
                    key={exp.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 relative"
                  >
                    {/* Date column */}
                    <div className="md:col-span-3 md:pr-8 md:text-right">
                      <p className="font-mono text-[13.5px] font-medium text-[#10233F] tabular-nums">
                        {exp.period}
                      </p>
                      <p className="mt-1 text-[12.5px] text-[#8A6421] font-medium">
                        {exp.type}
                      </p>
                    </div>

                    {/* Details column */}
                    <div className="md:col-span-9 pb-10 border-b border-[#ECE7DC] last:border-b-0 last:pb-0 relative">
                      {/* Minimal geometric node aligned with hairline spine */}
                      <span
                        aria-hidden="true"
                        className={`hidden md:block absolute -left-[calc(2.5rem+4px)] top-2 h-2 w-2 rounded-full border ${
                          index === 0
                            ? 'bg-[#8A6421] border-[#8A6421]'
                            : 'bg-[#FFFFFF] border-[#8A6421]'
                        }`}
                      />
                      <h3 className="font-serif text-[26px] font-medium leading-[1.2] text-[#10233F]">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-[15px] text-[#34445B]">
                        <span className="font-medium text-[#10233F]">{exp.institution}</span>
                        <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                          ·
                        </span>
                        {exp.department}
                      </p>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#34445B] max-w-2xl">
                        {exp.description}
                      </p>

                      {exp.responsibilities.length > 0 && (
                        <ul className="mt-4 space-y-1.5 text-[14px] text-[#34445B]">
                          {exp.responsibilities.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 rounded-full bg-[#8A6421] shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </SectionReveal>
    </div>
  );
}
