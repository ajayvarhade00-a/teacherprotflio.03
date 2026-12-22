export interface JourneyItem {
  period: string;
  title: string;
  summary: string;
}

export interface LabelValue {
  label: string;
  value: string;
}

export interface ExpertiseItem {
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
  context: string;
}

export interface AnnouncementItem {
  id: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  linkTo: string;
  linkLabel: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization: string;
  university: string;
  location: string;
  year: string;
  thesis: string;
  honors?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  institution: string;
  department: string;
  period: string;
  type: string;
  description: string;
  responsibilities: string[];
}

export interface MethodologyItem {
  number: string;
  title: string;
  description: string;
}

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  level: string;
  semester: string;
  credits: string;
  specialization: string;
  description: string;
  topics: string[];
  syllabusUrl: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  courseCode: string;
  format: string;
  description: string;
  url: string;
}

export interface AcademicActivityItem {
  title: string;
  period: string;
  description: string;
}

export interface PublicationItem {
  id: string;
  type: string;
  year: string;
  featured: boolean;
  title: string;
  authors: string;
  venue: string;
  volumeInfo: string;
  doi: string;
  link: string;
  abstract: string;
}

export interface ResearchProjectItem {
  id: string;
  title: string;
  role: string;
  agency: string;
  period: string;
  status: string;
  summary: string;
}

export interface ResearchAwardItem {
  id: string;
  year: string;
  title: string;
  issuer: string;
  note: string;
}

export interface AchievementItem {
  id: string;
  category: string;
  year: string;
  title: string;
  organization: string;
  description: string;
}

export interface MembershipItem {
  organization: string;
  role: string;
  period: string;
}

export interface MentoringHighlightItem {
  title: string;
  metric: string;
  description: string;
}

export interface GuidedProjectItem {
  id: string;
  title: string;
  cohort: string;
  students: string;
  outcome: string;
  summary: string;
}

export interface StudentAchievementItem {
  id: string;
  student: string;
  program: string;
  achievement: string;
  note: string;
}

export interface CollegeEventItem {
  id: string;
  date: string;
  role: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  title: string;
  caption: string;
  category: string;
}

export interface SocialLinkItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface TeacherData {
  profile: {
    fullName: string;
    shortName: string;
    honorific: string;
    designation: string;
    department: string;
    college: string;
    campusCity: string;
    portrait: string;
    portraitAlt: string;
    portraitCaption: string;
    officeLocation: string;
    officeHours: string;
    languages: string[];
    tagline: string;
    philosophy: string;
    biographyLead: string;
    biographyParagraphs: string[];
    academicJourney: JourneyItem[];
    personalProfile: LabelValue[];
    areasOfExpertise: ExpertiseItem[];
    professionalInterests: string[];
  };
  media: {
    campusHero: string;
    campusHeroAlt: string;
    teachingRoom: string;
    teachingRoomAlt: string;
    researchDesk: string;
    researchDeskAlt: string;
    libraryRoom: string;
    libraryRoomAlt: string;
    auditorium: string;
    auditoriumAlt: string;
  };
  statistics: StatItem[];
  announcements: AnnouncementItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
  teachingMethodology: MethodologyItem[];
  courses: CourseItem[];
  learningResources: ResourceItem[];
  academicActivities: AcademicActivityItem[];
  researchInterests: ExpertiseItem[];
  publications: PublicationItem[];
  researchProjects: ResearchProjectItem[];
  researchAwards: ResearchAwardItem[];
  achievements: AchievementItem[];
  memberships: MembershipItem[];
  mentoringHighlights: MentoringHighlightItem[];
  guidedProjects: GuidedProjectItem[];
  studentAchievements: StudentAchievementItem[];
  collegeEvents: CollegeEventItem[];
  gallery: GalleryItem[];
  contact: {
    email: string;
    secondaryEmail: string;
    phone: string;
    officeAddress: string[];
    mapLabel: string;
    mapNote: string;
    mapEmbedUrl: string;
  };
  socialLinks: SocialLinkItem[];
  navigation: NavItem[];
}

export const teacherData: TeacherData;
