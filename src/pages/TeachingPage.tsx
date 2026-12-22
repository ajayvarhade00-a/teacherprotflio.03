import { useMemo, useState } from 'react';
import { BookOpen, FileText } from 'lucide-react';
import { teacherData } from '../data/teacherData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { filterCourses, getCourseLevels } from '../utils/portfolio';
import PageHeader from '../components/PageHeader';
import EditorialImage from '../components/EditorialImage';
import SectionHeading from '../components/SectionHeading';
import SectionReveal from '../components/SectionReveal';

export default function TeachingPage() {
  useDocumentMeta(
    'Teaching & Courses',
    `Current subjects, course descriptions, teaching methodology, and student learning resources by ${teacherData.profile.fullName}.`
  );

  const [selectedLevel, setSelectedLevel] = useState('All');
  const levels = useMemo(() => getCourseLevels(teacherData.courses), []);
  const visibleCourses = useMemo(
    () => filterCourses(teacherData.courses, selectedLevel),
    [selectedLevel]
  );

  return (
    <div>
      <PageHeader
        kicker="Curriculum & Pedagogy"
        title="Teaching & Courses"
        description="Subjects currently taught, seminar methodology, student learning resources, and departmental teaching activities."
        meta={`Office Hours: ${teacherData.profile.officeHours} · ${teacherData.profile.officeLocation}`}
      />

      {/* Teaching Methodology + Seminar Photograph */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#8A6421]">
              Pedagogical Approach
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.85rem,3vw,2.45rem)] font-medium leading-[1.15] text-[#10233F]">
              Teaching Methodology
            </h2>
            <div className="mt-7 divide-y divide-[#E4DFD4]">
              {teacherData.teachingMethodology.map((pillar) => (
                <div key={pillar.number} className="py-5 first:pt-2 grid grid-cols-12 gap-4">
                  <span className="col-span-2 sm:col-span-1 font-mono text-[13px] text-[#8A6421] pt-1 tabular-nums">
                    {pillar.number}
                  </span>
                  <div className="col-span-10 sm:col-span-11">
                    <h3 className="font-serif text-[22px] font-medium text-[#10233F]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#34445B]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <EditorialImage
              src={teacherData.media.teachingRoom}
              alt={teacherData.media.teachingRoomAlt}
              fallbackLabel="University Seminar Room"
              containerClassName="flex-1 min-h-[300px] border border-[#E4DFD4] aspect-[4/3] lg:aspect-auto"
            />
            <p className="mt-2.5 text-[12.5px] font-serif italic text-[#5F6E82]">
              Seminar room placeholder — update media.teachingRoom in src/data/teacherData.js.
            </p>
          </div>
        </div>
      </section>

      {/* Subjects & Courses with Level Filter */}
      <SectionReveal>
        <section className="bg-[#FFFFFF] border-y border-[#E4DFD4]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-[#E4DFD4]">
              <div>
                <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#8A6421] mb-2">
                  Current Offering
                </p>
                <h2 className="font-serif text-[clamp(1.85rem,3vw,2.4rem)] font-medium leading-[1.15] text-[#10233F]">
                  Subjects & Courses
                </h2>
              </div>

              {/* Interactive Level Filter Controls */}
              <div
                role="tablist"
                aria-label="Filter courses by academic level"
                className="inline-flex items-center gap-1 p-1 bg-[#F3F0EA] rounded-sm border border-[#E4DFD4] self-start"
              >
                {levels.map((level) => {
                  const active = selectedLevel === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedLevel(level)}
                      className={`px-3.5 py-1.5 text-[13px] font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#FFFFFF] text-[#10233F] border border-[#DED8CA]'
                          : 'text-[#4B5A70] hover:text-[#10233F] border border-transparent'
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              {visibleCourses.map((course) => (
                <article
                  key={course.id}
                  className="border border-[#E4DFD4] bg-[#FAF9F6] p-7 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-[12.5px] text-[#5F6E82]">
                      <span className="font-mono font-medium text-[#8A6421]">
                        {course.code}
                      </span>
                      <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                        ·
                      </span>
                      <span>{course.level}</span>
                      <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                        ·
                      </span>
                      <span>{course.semester}</span>
                    </p>
                    <h3 className="mt-2.5 font-serif text-[25px] font-medium leading-[1.2] text-[#10233F]">
                      {course.title}
                    </h3>
                    <p className="mt-1 text-[13px] text-[#5F6E82]">
                      {course.specialization}
                      <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                        ·
                      </span>
                      {course.credits}
                    </p>
                    <p className="mt-4 text-[14.5px] leading-relaxed text-[#34445B]">
                      {course.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E4DFD4] flex items-center justify-between gap-4">
                    <p className="text-[12.5px] text-[#5F6E82] truncate">
                      Topics: {course.topics.join(' · ')}
                    </p>
                    <a
                      href={course.syllabusUrl}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#10233F] hover:text-[#8A6421] whitespace-nowrap shrink-0 transition-colors"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Materials</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* Course Materials & Learning Resources */}
      <SectionReveal>
        <section
          id="course-materials"
          className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-20"
        >
          <SectionHeading
            kicker="Resources"
            title="Course Materials & Learning Guides"
            description="Syllabi, lecture handouts, reading packets, and academic writing guides for enrolled students."
          />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {teacherData.learningResources.map((res) => (
              <div
                key={res.id}
                className="flex items-start justify-between gap-4 border border-[#E4DFD4] bg-[#FFFFFF] p-6"
              >
                <div className="flex items-start gap-3.5">
                  <FileText
                    className="h-5 w-5 text-[#8A6421] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[12.5px] text-[#5F6E82]">
                      <span className="font-mono text-[#8A6421]">{res.courseCode}</span>
                      <span aria-hidden="true" className="mx-2 text-[#B8AE98]">
                        ·
                      </span>
                      <span>{res.format}</span>
                    </p>
                    <h3 className="mt-1 font-serif text-[21px] font-medium text-[#10233F]">
                      {res.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#34445B]">
                      {res.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </SectionReveal>

      {/* Academic Activities */}
      <SectionReveal>
        <section className="bg-[#F3F0EA] border-t border-[#E4DFD4]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-20">
            <SectionHeading
              kicker="Institutional Service"
              title="Academic Activities"
              description="Curricular governance, colloquium leadership, and examination responsibilities."
            />

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              {teacherData.academicActivities.map((activity) => (
                <article key={activity.title} className="pt-5 border-t border-[#CEC7B7]">
                  <p className="font-mono text-[12.5px] text-[#8A6421]">{activity.period}</p>
                  <h3 className="mt-2 font-serif text-[22px] font-medium text-[#10233F]">
                    {activity.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#34445B]">
                    {activity.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </SectionReveal>
    </div>
  );
}
