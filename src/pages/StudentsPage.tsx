import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { teacherData } from '../data/teacherData';
import type { GalleryItem } from '../data/teacherData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { filterGallery, getGalleryCategories } from '../utils/portfolio';
import PageHeader from '../components/PageHeader';
import EditorialImage from '../components/EditorialImage';
import SectionHeading from '../components/SectionHeading';
import SectionReveal from '../components/SectionReveal';

export default function StudentsPage() {
  useDocumentMeta(
    'Students & Activities',
    `Student mentoring, project guidance, student achievements, college events, workshops, and gallery for ${teacherData.profile.fullName}.`
  );

  const [galleryCategory, setGalleryCategory] = useState('All');
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  const galleryCategories = useMemo(
    () => getGalleryCategories(teacherData.gallery),
    []
  );
  const visibleGallery = useMemo(
    () => filterGallery(teacherData.gallery, galleryCategory),
    [galleryCategory]
  );

  useEffect(() => {
    if (!activeImage) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImage]);

  return (
    <div>
      <PageHeader
        kicker="Mentorship & Campus Life"
        title="Students & Activities"
        description="Student advising, capstone and project supervision, student accomplishments, departmental events, and an archival campus gallery."
      />

      {/* Mentoring Highlights Row */}
      <section className="bg-[#FAF9F6] border-b border-[#E4DFD4]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teacherData.mentoringHighlights.map((item) => (
              <div
                key={item.title}
                className="border border-[#E4DFD4] bg-[#FFFFFF] p-7"
              >
                <p className="font-serif text-[30px] font-medium text-[#10233F] tabular-nums leading-tight">
                  {item.metric}
                </p>
                <h2 className="mt-2 font-sans text-[15px] font-semibold text-[#8A6421]">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#34445B]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Guidance */}
      <SectionReveal>
        <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-20">
          <SectionHeading
            kicker="Supervision"
            title="Project Guidance"
            description="Selected undergraduate capstones, postgraduate theses, and student-led research studies."
          />

          <div className="mt-8 divide-y divide-[#E4DFD4] border-b border-[#E4DFD4]">
            {teacherData.guidedProjects.map((project, index) => (
              <article
                key={project.id}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-2 font-mono text-[13px] text-[#8A6421] tabular-nums pt-1">
                  {String(index + 1).padStart(2, '0')} · Project
                </div>
                <div className="md:col-span-10">
                  <p className="text-[12.5px] text-[#5F6E82]">{project.cohort}</p>
                  <h3 className="mt-1.5 font-serif text-[25px] font-medium leading-[1.2] text-[#10233F]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#34445B]">
                    {project.summary}
                  </p>
                  <p className="mt-2.5 text-[13.5px] text-[#5F6E82]">
                    <span className="font-medium text-[#10233F]">Students:</span>{' '}
                    {project.students}
                    <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                      ·
                    </span>
                    <span className="font-medium text-[#10233F]">Outcome:</span>{' '}
                    {project.outcome}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </SectionReveal>

      {/* Student Achievements & College Events */}
      <SectionReveal>
        <section className="bg-[#FFFFFF] border-y border-[#E4DFD4]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-6">
                <SectionHeading
                  kicker="Honors"
                  title="Student Achievements"
                />
                <div className="mt-6 divide-y divide-[#E4DFD4] border-b border-[#E4DFD4]">
                  {teacherData.studentAchievements.map((entry) => (
                    <article key={entry.id} className="py-5">
                      <p className="text-[12.5px] text-[#5F6E82]">
                        <span className="font-medium text-[#10233F]">{entry.student}</span>
                        <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                          ·
                        </span>
                        <span>{entry.program}</span>
                      </p>
                      <h3 className="mt-1.5 font-serif text-[22px] font-medium text-[#10233F]">
                        {entry.achievement}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[#5F6E82]">
                        {entry.note}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <SectionHeading
                  kicker="Campus Calendar"
                  title="College Events & Workshops"
                />
                <div className="mt-6 divide-y divide-[#E4DFD4] border-b border-[#E4DFD4]">
                  {teacherData.collegeEvents.map((event) => (
                    <article key={event.id} className="py-5">
                      <p className="text-[12.5px] text-[#5F6E82]">
                        <span className="font-mono text-[#8A6421] tabular-nums">
                          {event.date}
                        </span>
                        <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                          ·
                        </span>
                        <span>{event.role}</span>
                      </p>
                      <h3 className="mt-1.5 font-serif text-[22px] font-medium text-[#10233F]">
                        {event.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[#5F6E82]">
                        {event.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* Filterable Photo Gallery with Lightbox */}
      <SectionReveal>
        <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-[#E4DFD4]">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#8A6421] mb-2">
                Visual Archive
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,3vw,2.4rem)] font-medium leading-[1.15] text-[#10233F]">
                Gallery
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter gallery by category"
              className="flex flex-wrap items-center gap-1.5"
            >
              {galleryCategories.map((category) => {
                const active = galleryCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setGalleryCategory(category)}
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
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleGallery.map((item) => (
              <figure key={item.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveImage(item)}
                  aria-label={`View larger image: ${item.title}`}
                  className="group text-left border border-[#E4DFD4] bg-[#FFFFFF] p-2 transition-colors hover:border-[#B28636] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A6421] cursor-pointer"
                >
                  <EditorialImage
                    src={item.image}
                    alt={item.alt}
                    fallbackLabel={item.title}
                    containerClassName="aspect-[4/3] w-full"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
                <figcaption className="mt-3">
                  <p className="text-[12px] font-medium text-[#8A6421]">{item.category}</p>
                  <p className="mt-0.5 font-serif text-[20px] font-medium leading-snug text-[#10233F]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[13px] text-[#5F6E82]">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </SectionReveal>

      {/* Accessible Lightbox Modal */}
      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
          onClick={() => setActiveImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B182C]/85 p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#FAF9F6] border border-[#E4DFD4] p-4 sm:p-6"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E4DFD4]">
              <div>
                <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#8A6421]">
                  {activeImage.category}
                </p>
                <h3 className="mt-1 font-serif text-[24px] font-medium text-[#10233F]">
                  {activeImage.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveImage(null)}
                aria-label="Close image preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#CEC7B7] text-[#10233F] hover:bg-[#10233F] hover:text-[#FAF9F6] transition-colors cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4">
              <EditorialImage
                src={activeImage.image}
                alt={activeImage.alt}
                fallbackLabel={activeImage.title}
                containerClassName="aspect-[16/10] w-full border border-[#E4DFD4]"
                className="h-full w-full object-cover"
              />
              <p className="mt-3 text-[14px] text-[#34445B]">{activeImage.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
