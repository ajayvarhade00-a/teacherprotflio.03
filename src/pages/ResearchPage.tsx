import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { teacherData } from '../data/teacherData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { filterPublications, getPublicationTypes } from '../utils/portfolio';
import PageHeader from '../components/PageHeader';
import EditorialImage from '../components/EditorialImage';
import SectionHeading from '../components/SectionHeading';
import SectionReveal from '../components/SectionReveal';

export default function ResearchPage() {
  useDocumentMeta(
    'Research & Publications',
    `Research interests, peer-reviewed publications, books, projects, and scholarly honors of ${teacherData.profile.fullName}.`
  );

  const [selectedType, setSelectedType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const publicationTypes = useMemo(
    () => getPublicationTypes(teacherData.publications),
    []
  );

  const filteredPublications = useMemo(
    () => filterPublications(teacherData.publications, selectedType, searchQuery),
    [selectedType, searchQuery]
  );

  return (
    <div>
      <PageHeader
        kicker="Scholarly Record"
        title="Research & Publications"
        description="Areas of inquiry, peer-reviewed journal articles, conference papers, monographs, funded research projects, and scholarly recognitions."
        meta={`${teacherData.publications.length} template entries · Editable in src/data/teacherData.js`}
      />

      {/* Research Interests + Desk Photograph */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <EditorialImage
              src={teacherData.media.researchDesk}
              alt={teacherData.media.researchDeskAlt}
              fallbackLabel="Research Archive"
              containerClassName="flex-1 min-h-[280px] border border-[#E4DFD4] aspect-[4/3] lg:aspect-auto"
            />
            <p className="mt-2.5 text-[12.5px] font-serif italic text-[#5F6E82]">
              Research desk placeholder — update media.researchDesk in src/data/teacherData.js.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#8A6421]">
              Inquiry Focus
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.85rem,3vw,2.45rem)] font-medium leading-[1.15] text-[#10233F]">
              Research Interests
            </h2>
            <div className="mt-6 divide-y divide-[#E4DFD4]">
              {teacherData.researchInterests.map((interest, idx) => (
                <div key={interest.title} className="py-5 first:pt-2">
                  <p className="font-mono text-[12px] text-[#8A6421] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-1 font-serif text-[23px] font-medium text-[#10233F]">
                    {interest.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#34445B]">
                    {interest.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Publications Catalog */}
      <section className="bg-[#FFFFFF] border-y border-[#E4DFD4]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-20">
          <div className="pb-6 border-b border-[#E4DFD4]">
            <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#8A6421] mb-2">
              Bibliography
            </p>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <h2 className="font-serif text-[clamp(1.85rem,3vw,2.4rem)] font-medium leading-[1.15] text-[#10233F]">
                  Published Works
                </h2>
                <p className="mt-1.5 text-[14px] text-[#5F6E82] tabular-nums">
                  Showing {filteredPublications.length} of {teacherData.publications.length}{' '}
                  entries
                </p>
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-72">
                <label htmlFor="publication-search" className="sr-only">
                  Search publications
                </label>
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5F6E82]"
                  aria-hidden="true"
                />
                <input
                  id="publication-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search title, venue, year..."
                  className="w-full rounded-sm border border-[#CEC7B7] bg-[#FAF9F6] py-2 pl-9 pr-9 text-[14px] text-[#10233F] placeholder:text-[#6D7A8C] focus:border-[#10233F] focus:bg-[#FFFFFF] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear publication search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5F6E82] hover:text-[#10233F]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter publications by type"
              className="mt-6 flex flex-wrap items-center gap-1.5"
            >
              {publicationTypes.map((type) => {
                const active = selectedType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedType(type)}
                    className={`px-3.5 py-1.5 text-[13px] font-medium rounded-sm border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#10233F] text-[#FAF9F6] border-[#10233F]'
                        : 'bg-[#FAF9F6] text-[#34445B] border-[#E4DFD4] hover:border-[#B28636] hover:text-[#10233F]'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredPublications.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-[24px] text-[#10233F]">
                No publications match your current filter.
              </p>
              <p className="mt-2 text-[14.5px] text-[#5F6E82]">
                Adjust your search term or select another publication category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedType('All');
                  setSearchQuery('');
                }}
                className="mt-5 px-5 py-2 text-[13.5px] font-medium bg-[#10233F] text-[#FAF9F6] rounded-sm hover:bg-[#1D3557] transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E4DFD4]">
              {filteredPublications.map((pub) => (
                <article
                  key={pub.id}
                  className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                >
                  <div className="md:col-span-2">
                    <p className="font-mono text-[14px] font-medium text-[#8A6421] tabular-nums">
                      {pub.year}
                    </p>
                    <p className="mt-1 text-[12.5px] text-[#5F6E82]">{pub.type}</p>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="font-serif text-[24px] font-medium leading-[1.25] text-[#10233F]">
                      {pub.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] font-medium text-[#34445B]">
                      {pub.authors}
                    </p>
                    <p className="mt-1 text-[13.5px] text-[#5F6E82]">
                      <span className="italic">{pub.venue}</span>
                      <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                        ·
                      </span>
                      <span>{pub.volumeInfo}</span>
                    </p>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-[#34445B]">
                      {pub.abstract}
                    </p>
                    <p className="mt-2.5 font-mono text-[12px] text-[#5F6E82]">
                      DOI / ISBN: {pub.doi}
                    </p>
                  </div>
                  <div className="md:col-span-2 flex md:justify-end pt-1">
                    <a
                      href={pub.link}
                      target={pub.link.startsWith('http') ? '_blank' : undefined}
                      rel={pub.link.startsWith('http') ? 'noreferrer' : undefined}
                      className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#10233F] hover:text-[#8A6421] whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>Access Link</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Research Projects & Awards */}
      <SectionReveal>
        <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                kicker="Grants & Studies"
                title="Research Projects"
              />
              <div className="mt-6 divide-y divide-[#E4DFD4] border-b border-[#E4DFD4]">
                {teacherData.researchProjects.map((project) => (
                  <article key={project.id} className="py-6">
                    <p className="text-[12.5px] text-[#5F6E82]">
                      <span className="font-medium text-[#8A6421]">{project.status}</span>
                      <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                        ·
                      </span>
                      <span className="font-mono tabular-nums">{project.period}</span>
                    </p>
                    <h3 className="mt-2 font-serif text-[23px] font-medium leading-[1.25] text-[#10233F]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] text-[#5F6E82]">
                      {project.role}
                      <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                        ·
                      </span>
                      {project.agency}
                    </p>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-[#34445B]">
                      {project.summary}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <SectionHeading
                kicker="Distinctions"
                title="Research Awards"
              />
              <div className="mt-6 divide-y divide-[#E4DFD4] border-b border-[#E4DFD4]">
                {teacherData.researchAwards.map((award) => (
                  <article key={award.id} className="py-6">
                    <p className="font-mono text-[12.5px] text-[#8A6421] tabular-nums">
                      {award.year}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[22px] font-medium text-[#10233F]">
                      {award.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] font-medium text-[#34445B]">
                      {award.issuer}
                    </p>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#5F6E82]">
                      {award.note}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </SectionReveal>
    </div>
  );
}
