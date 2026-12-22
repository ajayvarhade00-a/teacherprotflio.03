/**
 * Centralized Faculty Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Edit the values in this single file to personalize the entire website.
 * Every page — Home, About, Education & Experience, Teaching & Courses,
 * Research & Publications, Achievements, Students & Activities, and Contact —
 * reads directly from `teacherData`.
 *
 * Guidelines:
 * - Replace bracketed placeholders such as [Teacher Full Name] with real details.
 * - Replace image paths under `media` with your own photographs placed in
 *   `public/` or `src/assets/images/`.
 * - Add or remove items from arrays (education, courses, publications, etc.)
 *   and the layouts, counts, and filters update automatically.
 */

export const teacherData = {
  // 1. Core Identity & Site Metadata
  profile: {
    fullName: "[Teacher Full Name]",
    shortName: "[Teacher Name]",
    honorific: "[Title]",
    designation: "[Academic Designation]",
    department: "[Department Name]",
    college: "[College / University Name]",
    campusCity: "[City, State / Country]",
    portrait: "/src/assets/images/hero_faculty_portrait_1797961346076.jpg",
    portraitAlt: "[Teacher Full Name] academic portrait placeholder",
    portraitCaption: "Portrait placeholder — update profile.portrait in src/data/teacherData.js",
    officeLocation: "[Building Name, Room Number]",
    officeHours: "[Day & Time, e.g., Tue & Thu, 2:00 PM – 4:00 PM]",
    languages: ["[Language 1]", "[Language 2]"],
    tagline:
      "[Concise academic introduction summarizing teaching focus, scholarly inquiry, and commitment to student mentorship.]",
    philosophy:
      "[Short academic philosophy statement expressing the educator's approach to inquiry, rigorous scholarship, and thoughtful classroom dialogue.]",
    biographyLead:
      "[Opening biography paragraph introducing the faculty member's academic vocation, foundational discipline, and institutional role at the college.]",
    biographyParagraphs: [
      "[Second biography paragraph describing core teaching responsibilities, curricular development, and long-standing commitment to undergraduate or postgraduate education.]",
      "[Third biography paragraph outlining scholarly direction, interdisciplinary collaborations, and participation in academic governance, committees, or community outreach.]",
    ],
    academicJourney: [
      {
        period: "[Start Year – End Year]",
        title: "[Foundational Study & Early Inquiry]",
        summary:
          "[Brief note on formative academic training, early research interests, and scholarly milestones.]",
      },
      {
        period: "[Start Year – End Year]",
        title: "[Faculty Appointment & Curriculum Building]",
        summary:
          "[Brief note on transitioning into university teaching, developing core courses, and mentoring student cohorts.]",
      },
      {
        period: "[Start Year – Present]",
        title: "[Current Academic Leadership & Research]",
        summary:
          "[Brief note on present role, departmental stewardship, ongoing publications, and collaborative initiatives.]",
      },
    ],
    personalProfile: [
      { label: "Full Name", value: "[Teacher Full Name]" },
      { label: "Current Role", value: "[Academic Designation]" },
      { label: "Department", value: "[Department Name]" },
      { label: "Institution", value: "[College / University Name]" },
      { label: "Specialization", value: "[Primary Area of Specialization]" },
      { label: "Faculty ID / ORCID", value: "[ORCID / Faculty ID Placeholder]" },
      { label: "Office Hours", value: "[Day & Time]" },
      { label: "Languages", value: "[Language 1], [Language 2]" },
    ],
    areasOfExpertise: [
      {
        title: "[Area of Expertise 01]",
        description: "[Concise description of conceptual scope, methods, or subfield focus.]",
      },
      {
        title: "[Area of Expertise 02]",
        description: "[Concise description of conceptual scope, methods, or subfield focus.]",
      },
      {
        title: "[Area of Expertise 03]",
        description: "[Concise description of conceptual scope, methods, or subfield focus.]",
      },
      {
        title: "[Area of Expertise 04]",
        description: "[Concise description of conceptual scope, methods, or subfield focus.]",
      },
    ],
    professionalInterests: [
      "[Professional Interest 01]",
      "[Professional Interest 02]",
      "[Professional Interest 03]",
      "[Professional Interest 04]",
      "[Professional Interest 05]",
      "[Professional Interest 06]",
    ],
  },

  // 2. Shared Editorial Photography Placeholders
  media: {
    campusHero: "/src/assets/images/campus_architecture_1797961346450.jpg",
    campusHeroAlt: "University courtyard architecture placeholder photograph",
    teachingRoom: "/src/assets/images/lecture_hall_teaching_1797961348783.jpg",
    teachingRoomAlt: "University seminar room placeholder photograph",
    researchDesk: "/src/assets/images/academic_research_desk_1797961348629.jpg",
    researchDeskAlt: "Academic study desk and bound journals placeholder photograph",
    libraryRoom: "/src/assets/images/campus_library_gallery_1797961349754.jpg",
    libraryRoomAlt: "University library reading room placeholder photograph",
    auditorium: "/src/assets/images/seminar_workshop_gallery_1797961351081.jpg",
    auditoriumAlt: "University lecture auditorium placeholder photograph",
  },

  // 3. Key Statistics Displayed on Home Page
  // Update labels and values with verified figures once known.
  statistics: [
    {
      value: "[00+]",
      label: "Years of Teaching",
      context: "[Academic tenure placeholder]",
    },
    {
      value: "[00]",
      label: "Published Works",
      context: "[Journals, books & papers]",
    },
    {
      value: "[00]",
      label: "Courses Taught",
      context: "[Undergraduate & postgraduate]",
    },
    {
      value: "[00+]",
      label: "Students Mentored",
      context: "[Projects & academic advising]",
    },
  ],

  // 4. Latest Announcements on Home Page
  announcements: [
    {
      id: "ann-1",
      date: "[Month DD, YYYY]",
      category: "Course Notice",
      title: "[Announcement Title — e.g., Semester Syllabus & Office Hours Update]",
      summary:
        "[Short summary informing students and colleagues about updated schedules, reading lists, or submission deadlines.]",
      linkTo: "/teaching",
      linkLabel: "View Teaching",
    },
    {
      id: "ann-2",
      date: "[Month DD, YYYY]",
      category: "Research",
      title: "[Announcement Title — e.g., Forthcoming Paper or Conference Session]",
      summary:
        "[Short summary describing an upcoming presentation, journal issue, or collaborative research call.]",
      linkTo: "/research",
      linkLabel: "View Research",
    },
    {
      id: "ann-3",
      date: "[Month DD, YYYY]",
      category: "Department Event",
      title: "[Announcement Title — e.g., Student Seminar, Workshop, or Guest Lecture]",
      summary:
        "[Short summary with date, venue placeholder, and participation note for students and faculty.]",
      linkTo: "/students",
      linkLabel: "View Activities",
    },
  ],

  // 5. Educational Qualifications (Education & Experience Page)
  education: [
    {
      id: "edu-1",
      degree: "[Doctorate / Highest Degree Title]",
      specialization: "[Field of Specialization]",
      university: "[University / Institution Name]",
      location: "[City, Country]",
      year: "[Passing Year]",
      thesis: "[Dissertation or Thesis Title Placeholder]",
      honors: "[Academic Distinction Placeholder, optional]",
    },
    {
      id: "edu-2",
      degree: "[Master's Degree Title]",
      specialization: "[Field of Specialization]",
      university: "[University / Institution Name]",
      location: "[City, Country]",
      year: "[Passing Year]",
      thesis: "[Research Project or Thesis Placeholder]",
      honors: "[Academic Distinction Placeholder, optional]",
    },
    {
      id: "edu-3",
      degree: "[Bachelor's Degree Title]",
      specialization: "[Core Discipline]",
      university: "[College / University Name]",
      location: "[City, Country]",
      year: "[Passing Year]",
      thesis: "[Capstone / Major Focus Placeholder]",
      honors: "[Academic Distinction Placeholder, optional]",
    },
  ],

  // 6. Teaching & Academic Experience Timeline
  experience: [
    {
      id: "exp-1",
      role: "[Current Academic Designation]",
      institution: "[College / University Name]",
      department: "[Department Name]",
      period: "[Start Year – Present]",
      type: "Current Position",
      description:
        "[Concise summary of teaching load, administrative responsibilities, course design, and mentorship at the current institution.]",
      responsibilities: [
        "[Key responsibility placeholder 01]",
        "[Key responsibility placeholder 02]",
        "[Key responsibility placeholder 03]",
      ],
    },
    {
      id: "exp-2",
      role: "[Previous Academic Designation]",
      institution: "[Previous Institution Name]",
      department: "[Department Name]",
      period: "[Start Year – End Year]",
      type: "Prior Appointment",
      description:
        "[Concise summary of prior teaching appointment, laboratory or seminar instruction, and departmental contributions.]",
      responsibilities: [
        "[Key responsibility placeholder 01]",
        "[Key responsibility placeholder 02]",
      ],
    },
    {
      id: "exp-3",
      role: "[Early Career / Visiting Role]",
      institution: "[Institution Name]",
      department: "[Department Name]",
      period: "[Start Year – End Year]",
      type: "Early Career",
      description:
        "[Concise summary of foundational teaching fellowship, assistantship, or visiting lecturer experience.]",
      responsibilities: [
        "[Key responsibility placeholder 01]",
        "[Key responsibility placeholder 02]",
      ],
    },
  ],

  // 7. Teaching Philosophy Pillars & Courses (Teaching & Courses Page)
  teachingMethodology: [
    {
      number: "01",
      title: "[Conceptual Clarity & First Principles]",
      description:
        "[Describe how lectures and readings build structured foundational understanding before advancing to complex applications.]",
    },
    {
      number: "02",
      title: "[Seminar Dialogue & Inquiry]",
      description:
        "[Describe how classroom discussion, questioning, and collaborative peer critique foster analytical reasoning.]",
    },
    {
      number: "03",
      title: "[Applied Practice & Assessment]",
      description:
        "[Describe practical assignments, case studies, laboratory work, or projects linking theory with real-world inquiry.]",
    },
  ],

  courses: [
    {
      id: "crs-1",
      code: "[CODE-101]",
      title: "[Course Title 01]",
      level: "Undergraduate",
      semester: "[Semester / Term]",
      credits: "[Credits]",
      specialization: "[Core / Specialization Track]",
      description:
        "[Concise overview of course objectives, principal themes, and expected student learning outcomes.]",
      topics: ["[Topic 01]", "[Topic 02]", "[Topic 03]"],
      syllabusUrl: "#course-materials",
    },
    {
      id: "crs-2",
      code: "[CODE-204]",
      title: "[Course Title 02]",
      level: "Undergraduate",
      semester: "[Semester / Term]",
      credits: "[Credits]",
      specialization: "[Core / Specialization Track]",
      description:
        "[Concise overview of course objectives, principal themes, and expected student learning outcomes.]",
      topics: ["[Topic 01]", "[Topic 02]", "[Topic 03]"],
      syllabusUrl: "#course-materials",
    },
    {
      id: "crs-3",
      code: "[CODE-501]",
      title: "[Course Title 03]",
      level: "Postgraduate",
      semester: "[Semester / Term]",
      credits: "[Credits]",
      specialization: "[Elective / Research Track]",
      description:
        "[Concise overview of advanced graduate seminar themes, literature analysis, and capstone requirements.]",
      topics: ["[Topic 01]", "[Topic 02]", "[Topic 03]"],
      syllabusUrl: "#course-materials",
    },
    {
      id: "crs-4",
      code: "[CODE-512]",
      title: "[Course Title 04]",
      level: "Postgraduate",
      semester: "[Semester / Term]",
      credits: "[Credits]",
      specialization: "[Elective / Research Track]",
      description:
        "[Concise overview of specialized methodology, studio/lab workshops, and independent research design.]",
      topics: ["[Topic 01]", "[Topic 02]", "[Topic 03]"],
      syllabusUrl: "#course-materials",
    },
  ],

  learningResources: [
    {
      id: "res-1",
      title: "[Course Syllabus Template]",
      courseCode: "[CODE-101]",
      format: "PDF Document",
      description: "[Weekly schedule, assessment rubric, and recommended readings placeholder.]",
      url: "#",
    },
    {
      id: "res-2",
      title: "[Lecture Handouts & Reading Packet]",
      courseCode: "[CODE-204]",
      format: "Archive / Slides",
      description: "[Annotated lecture slides, foundational texts, and problem sets placeholder.]",
      url: "#",
    },
    {
      id: "res-3",
      title: "[Research Writing & Citation Guide]",
      courseCode: "[All Courses]",
      format: "Reference Sheet",
      description: "[Guidelines for academic integrity, citation formatting, and seminar essays.]",
      url: "#",
    },
    {
      id: "res-4",
      title: "[Recommended Reference Library]",
      courseCode: "[Postgraduate]",
      format: "Reading List",
      description: "[Curated list of core textbooks, journals, and open-access archives.]",
      url: "#",
    },
  ],

  academicActivities: [
    {
      title: "[Curriculum Revision & Board of Studies]",
      period: "[Year / Cycle]",
      description: "[Summary of syllabus design, program review, or assessment committee participation.]",
    },
    {
      title: "[Departmental Colloquium Coordination]",
      period: "[Year / Cycle]",
      description: "[Summary of organizing faculty seminars, student reading circles, or guest lectures.]",
    },
    {
      title: "[Examination & Academic Advising]",
      period: "[Ongoing]",
      description: "[Summary of academic mentoring, dissertation viva panels, and student advising hours.]",
    },
  ],

  // 8. Research & Publications (Research Page + Home Featured)
  researchInterests: [
    {
      title: "[Research Theme 01]",
      description: "[Brief description of the central questions, methodology, and academic relevance.]",
    },
    {
      title: "[Research Theme 02]",
      description: "[Brief description of the central questions, methodology, and academic relevance.]",
    },
    {
      title: "[Research Theme 03]",
      description: "[Brief description of the central questions, methodology, and academic relevance.]",
    },
  ],

  publications: [
    {
      id: "pub-1",
      type: "Journal Article",
      year: "2026",
      featured: true,
      title: "[Research Paper Title Placeholder 01]",
      authors: "[Teacher Full Name], [Co-Author Name]",
      venue: "[Journal Name Placeholder]",
      volumeInfo: "[Vol. XX, Issue X, pp. XX–XX]",
      doi: "[10.0000/placeholder.001]",
      link: "#",
      abstract:
        "[Brief one- to two-sentence summary outlining the research problem, approach, and primary scholarly contribution.]",
    },
    {
      id: "pub-2",
      type: "Conference Paper",
      year: "2025",
      featured: true,
      title: "[Conference Paper Title Placeholder 02]",
      authors: "[Teacher Full Name], [Co-Author Name]",
      venue: "[International Conference Name Placeholder]",
      volumeInfo: "[Proceedings, City, Country]",
      doi: "[10.0000/placeholder.002]",
      link: "#",
      abstract:
        "[Brief one- to two-sentence summary outlining the conference presentation and key analytical findings.]",
    },
    {
      id: "pub-3",
      type: "Book Chapter",
      year: "2024",
      featured: true,
      title: "[Book Chapter Title Placeholder 03]",
      authors: "[Teacher Full Name]",
      venue: "[Edited Volume Title · Publisher Name]",
      volumeInfo: "[Chapter X, pp. XX–XX · ISBN Placeholder]",
      doi: "[10.0000/placeholder.003]",
      link: "#",
      abstract:
        "[Brief description of the chapter scope, scholarly context, and contribution to the edited monograph.]",
    },
    {
      id: "pub-4",
      type: "Book",
      year: "2023",
      featured: false,
      title: "[Book or Monograph Title Placeholder]",
      authors: "[Teacher Full Name]",
      venue: "[Academic Press / Publisher Name]",
      volumeInfo: "[Edition · Page Count · ISBN Placeholder]",
      doi: "[ISBN 000-0-0000-0000-0]",
      link: "#",
      abstract:
        "[Concise overview of the monograph thesis, intended readership, and thematic structure.]",
    },
    {
      id: "pub-5",
      type: "Journal Article",
      year: "2022",
      featured: false,
      title: "[Research Paper Title Placeholder 04]",
      authors: "[Teacher Full Name], [Co-Author Name]",
      venue: "[Peer-Reviewed Journal Name]",
      volumeInfo: "[Vol. XX, Issue X, pp. XX–XX]",
      doi: "[10.0000/placeholder.004]",
      link: "#",
      abstract:
        "[Brief summary of empirical or theoretical observations and implications for future study.]",
    },
  ],

  researchProjects: [
    {
      id: "prj-1",
      title: "[Funded / Institutional Research Project Title 01]",
      role: "[Principal Investigator / Co-Investigator]",
      agency: "[Funding Body / University Grant Placeholder]",
      period: "[Start Year – End Year]",
      status: "Ongoing",
      summary: "[Concise summary of project objectives, collaborators, and anticipated outputs.]",
    },
    {
      id: "prj-2",
      title: "[Completed Research Project Title 02]",
      role: "[Principal Investigator / Collaborator]",
      agency: "[Funding Body / Department Grant Placeholder]",
      period: "[Start Year – End Year]",
      status: "Completed",
      summary: "[Concise summary of methodology, deliverables, and archival documentation.]",
    },
  ],

  researchAwards: [
    {
      id: "ra-1",
      year: "[Year]",
      title: "[Research Award or Best Paper Recognition Placeholder]",
      issuer: "[Conference / Academic Society / University Name]",
      note: "[Brief context describing the recognized paper or project.]",
    },
    {
      id: "ra-2",
      year: "[Year]",
      title: "[Research Fellowship or Grant Distinction Placeholder]",
      issuer: "[Granting Institution Name]",
      note: "[Brief context describing the research focus supported by the fellowship.]",
    },
  ],

  // 9. Achievements, Awards, Certifications, FDP & Memberships (Achievements Page)
  achievements: [
    {
      id: "ach-1",
      category: "Award",
      year: "[Year]",
      title: "[Academic Award or Teaching Recognition Title]",
      organization: "[Awarding College / University / Organization]",
      description: "[Short note describing the citation or reason for recognition.]",
    },
    {
      id: "ach-2",
      category: "Certification",
      year: "[Year]",
      title: "[Professional Certification or Qualification Title]",
      organization: "[Issuing Academic Body / Platform]",
      description: "[Credential scope, duration, or verification reference placeholder.]",
    },
    {
      id: "ach-3",
      category: "FDP",
      year: "[Year]",
      title: "[Faculty Development Program Title]",
      organization: "[Host University / Academic Staff College]",
      description: "[Duration, dates, and central pedagogical or research theme placeholder.]",
    },
    {
      id: "ach-4",
      category: "Workshop & Seminar",
      year: "[Year]",
      title: "[Workshop, Seminar, or Symposium Title]",
      organization: "[Organizing Department / Institution]",
      description: "[Participation role (Resource Person, Chair, or Participant) and topic summary.]",
    },
    {
      id: "ach-5",
      category: "Invited Lecture",
      year: "[Year]",
      title: "[Invited Lecture / Keynote Address Title]",
      organization: "[Host Institution / Conference Name]",
      description: "[Audience, city placeholder, and brief note on lecture focus.]",
    },
    {
      id: "ach-6",
      category: "Certification",
      year: "[Year]",
      title: "[Additional Accreditation or Pedagogical Certificate]",
      organization: "[Issuing Institution]",
      description: "[Short note summarizing competencies covered.]",
    },
  ],

  memberships: [
    {
      organization: "[Professional Academic Association 01]",
      role: "[Member / Life Member / Executive Committee]",
      period: "[Since Year]",
    },
    {
      organization: "[Learned Society / Research Council 02]",
      role: "[Associate / Regular Member]",
      period: "[Since Year]",
    },
    {
      organization: "[Editorial or Peer-Review Board 03]",
      role: "[Reviewer / Board Member]",
      period: "[Since Year]",
    },
  ],

  // 10. Students, Mentoring, Events & Gallery (Students & Activities Page)
  mentoringHighlights: [
    {
      title: "[Undergraduate & Class Advising]",
      metric: "[00+ Students]",
      description:
        "[Summary of academic progress reviews, career guidance, and regular office-hour advising.]",
    },
    {
      title: "[Project & Thesis Supervision]",
      metric: "[00 Projects]",
      description:
        "[Summary of final-year capstones, research theses, and interdisciplinary student teams guided.]",
    },
    {
      title: "[Student Research Co-Authorship]",
      metric: "[00 Papers / Talks]",
      description:
        "[Summary of supporting students in preparing conference abstracts, posters, and publications.]",
    },
  ],

  guidedProjects: [
    {
      id: "gp-1",
      title: "[Guided Student Project Title 01]",
      cohort: "[Academic Year · Degree Program]",
      students: "[Student Names Placeholder]",
      outcome: "[Conference Presentation / Capstone Merit / Prototype Placeholder]",
      summary: "[Brief overview of the problem explored and faculty supervision focus.]",
    },
    {
      id: "gp-2",
      title: "[Guided Student Project Title 02]",
      cohort: "[Academic Year · Degree Program]",
      students: "[Student Names Placeholder]",
      outcome: "[Research Report / Department Showcase Placeholder]",
      summary: "[Brief overview of methodology, literature synthesis, and student findings.]",
    },
    {
      id: "gp-3",
      title: "[Guided Student Project Title 03]",
      cohort: "[Academic Year · Degree Program]",
      students: "[Student Names Placeholder]",
      outcome: "[Community Initiative / Competition Placeholder]",
      summary: "[Brief overview of applied outcomes and mentorship milestones.]",
    },
  ],

  studentAchievements: [
    {
      id: "sa-1",
      student: "[Student Name Placeholder]",
      program: "[Degree & Batch Year]",
      achievement: "[Award, Fellowship, or Academic Milestone Placeholder]",
      note: "[Short context on faculty mentorship or course foundation.]",
    },
    {
      id: "sa-2",
      student: "[Student Name Placeholder]",
      program: "[Degree & Batch Year]",
      achievement: "[National / Inter-Collegiate Recognition Placeholder]",
      note: "[Short context on the project or scholarly event.]",
    },
    {
      id: "sa-3",
      student: "[Student Name Placeholder]",
      program: "[Degree & Batch Year]",
      achievement: "[Graduate Admission / Research Placement Placeholder]",
      note: "[Short context on recommendation and academic advising.]",
    },
  ],

  collegeEvents: [
    {
      id: "ev-1",
      date: "[Month YYYY]",
      role: "[Faculty Coordinator]",
      title: "[Annual Departmental Symposium / Colloquium]",
      description: "[Short overview of student presentations, keynote speakers, and participation.]",
    },
    {
      id: "ev-2",
      date: "[Month YYYY]",
      role: "[Organizer / Mentor]",
      title: "[Student Methodology Workshop or Study Circle]",
      description: "[Short overview of hands-on sessions, peer feedback, and learning outcomes.]",
    },
    {
      id: "ev-3",
      date: "[Month YYYY]",
      role: "[Faculty Advisor]",
      title: "[Institutional Exhibition or Academic Day]",
      description: "[Short overview of student projects, community outreach, and college involvement.]",
    },
  ],

  gallery: [
    {
      id: "gal-1",
      image: "/src/assets/images/campus_library_gallery_1797961349754.jpg",
      alt: "University library reading room placeholder",
      title: "[University Library & Study Session]",
      caption: "[Date / Academic Term · Caption placeholder for campus or research reading activity]",
      category: "Campus Life",
    },
    {
      id: "gal-2",
      image: "/src/assets/images/seminar_workshop_gallery_1797961351081.jpg",
      alt: "University auditorium keynote stage placeholder",
      title: "[Invited Lecture & Auditorium Keynote]",
      caption: "[Date / Venue · Caption placeholder for seminar or annual symposium]",
      category: "Seminars",
    },
    {
      id: "gal-3",
      image: "/src/assets/images/lecture_hall_teaching_1797961348783.jpg",
      alt: "University seminar room placeholder",
      title: "[Classroom Seminar & Discussion]",
      caption: "[Date / Course Code · Caption placeholder for interactive teaching session]",
      category: "Teaching",
    },
    {
      id: "gal-4",
      image: "/src/assets/images/campus_architecture_1797961346450.jpg",
      alt: "University courtyard colonnade placeholder",
      title: "[Academic Courtyard & Campus Heritage]",
      caption: "[Campus Location · Caption placeholder for college architecture photograph]",
      category: "Campus Life",
    },
    {
      id: "gal-5",
      image: "/src/assets/images/academic_research_desk_1797961348629.jpg",
      alt: "Archival research desk placeholder",
      title: "[Research Archive & Editorial Work]",
      caption: "[Department Study · Caption placeholder for publication or archival work]",
      category: "Research",
    },
  ],

  // 11. Contact Information & Social Profiles (Contact Page + Footer)
  contact: {
    email: "[faculty.email@college.edu]",
    secondaryEmail: "[department.office@college.edu]",
    phone: "[+00 (000) 000-0000]",
    officeAddress: [
      "[Department Name]",
      "[Building Name, Room Number]",
      "[College / University Name]",
      "[Street Address, City, Postal Code, Country]",
    ],
    mapLabel: "[College Campus Location Placeholder]",
    mapNote:
      "Replace contact.mapEmbedUrl in src/data/teacherData.js with your Google Maps embed URL when ready.",
    mapEmbedUrl: "",
  },

  socialLinks: [
    { label: "LinkedIn", href: "https://linkedin.com/in/your-profile" },
    { label: "Google Scholar", href: "https://scholar.google.com/" },
    { label: "ORCID", href: "https://orcid.org/" },
    { label: "ResearchGate", href: "https://www.researchgate.net/" },
  ],

  // 12. Navigation Structure
  navigation: [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Education", path: "/education" },
    { label: "Teaching", path: "/teaching" },
    { label: "Research", path: "/research" },
    { label: "Achievements", path: "/achievements" },
    { label: "Students", path: "/students" },
    { label: "Contact", path: "/contact" },
  ],
};
