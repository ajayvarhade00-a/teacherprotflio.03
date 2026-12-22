import { useMemo, useState } from 'react';
import { teacherData } from '../data/teacherData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  filterAchievements,
  getAchievementCategories,
} from '../utils/portfolio';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import SectionReveal from '../components/SectionReveal';

export default function AchievementsPage() {
  useDocumentMeta(
    'Achievements',
    `Academic awards, certifications, faculty development programs, workshops, invited lectures, and memberships of ${teacherData.profile.fullName}.`
  );

  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = useMemo(
    () => getAchievementCategories(teacherData.achievements),
    []
  );
  const visibleAchievements = useMemo(
    () => filterAchievements(teacherData.achievements, selectedCategory),
    [selectedCategory]
  );

  return (
    <div>
      <PageHeader
        kicker="Recognition & Service"
        title="Achievements"
        description="Academic honors, professional certifications, faculty development programs (FDP), workshops, seminars, invited lectures, and scholarly memberships."
        meta={`${teacherData.achievements.length} achievement records · ${teacherData.memberships.length} professional memberships`}
      />

      {/* Filterable Achievements Directory */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E4DFD4]">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#8A6421] mb-2">
              Archive
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.4rem)] font-medium leading-[1.15] text-[#10233F]">
              Awards, Certifications & Lectures
            </h2>
            <p className="mt-1.5 text-[14px] text-[#5F6E82] tabular-nums">
              Showing {visibleAchievements.length} of {teacherData.achievements.length} entries
            </p>
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter achievements by category"
          className="mt-6 flex flex-wrap items-center gap-1.5"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 text-[13px] font-medium rounded-sm border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#10233F] text-[#FAF9F6] border-[#10233F]'
                    : 'bg-[#FFFFFF] text-[#34445B] border-[#E4DFD4] hover:border-[#B28636] hover:text-[#10233F]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleAchievements.map((item) => (
            <article
              key={item.id}
              className="border border-[#E4DFD4] bg-[#FFFFFF] p-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-[12.5px] text-[#5F6E82]">
                  <span className="font-medium text-[#8A6421]">{item.category}</span>
                  <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">{item.year}</span>
                </p>
                <h3 className="mt-2.5 font-serif text-[24px] font-medium leading-[1.22] text-[#10233F]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[14px] font-medium text-[#34445B]">
                  {item.organization}
                </p>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#5F6E82]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Professional Memberships Ledger */}
      <SectionReveal>
        <section className="bg-[#FFFFFF] border-t border-[#E4DFD4]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-20">
            <SectionHeading
              kicker="Affiliations"
              title="Professional Memberships"
              description="Academic associations, learned societies, and peer-review or editorial boards."
            />

            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#CEC7B7] text-[12px] font-semibold tracking-[0.06em] uppercase text-[#5F6E82]">
                    <th className="py-3.5 pr-6">Organization / Society</th>
                    <th className="py-3.5 px-6">Role / Status</th>
                    <th className="py-3.5 pl-6 text-right">Term</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECE7DC] text-[15px]">
                  {teacherData.memberships.map((membership) => (
                    <tr key={membership.organization}>
                      <td className="py-5 pr-6 font-serif text-[21px] font-medium text-[#10233F]">
                        {membership.organization}
                      </td>
                      <td className="py-5 px-6 text-[#34445B]">{membership.role}</td>
                      <td className="py-5 pl-6 text-right font-mono text-[13px] text-[#5F6E82] tabular-nums">
                        {membership.period}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </SectionReveal>
    </div>
  );
}
