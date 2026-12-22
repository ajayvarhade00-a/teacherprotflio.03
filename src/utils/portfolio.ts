import type {
  AchievementItem,
  CourseItem,
  GalleryItem,
  PublicationItem,
} from '../data/teacherData';

export interface ContactFormValues {
  fullName: string;
  email: string;
  subject: string;
  inquiryType: string;
  message: string;
}

export interface ContactFormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function filterPublications(
  publications: PublicationItem[],
  type: string,
  query: string
): PublicationItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return publications.filter((item) => {
    const matchesType = type === 'All' || item.type === type;
    if (!matchesType) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      item.title,
      item.authors,
      item.venue,
      item.year,
      item.type,
      item.doi,
      item.abstract,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function getPublicationTypes(publications: PublicationItem[]): string[] {
  const seen = new Set<string>();
  publications.forEach((pub) => {
    if (pub.type.trim()) {
      seen.add(pub.type);
    }
  });
  return ['All', ...Array.from(seen)];
}

export function filterCourses(courses: CourseItem[], level: string): CourseItem[] {
  if (level === 'All') {
    return courses;
  }
  return courses.filter((course) => course.level === level);
}

export function getCourseLevels(courses: CourseItem[]): string[] {
  const seen = new Set<string>();
  courses.forEach((course) => {
    if (course.level.trim()) {
      seen.add(course.level);
    }
  });
  return ['All', ...Array.from(seen)];
}

export function filterAchievements(
  achievements: AchievementItem[],
  category: string
): AchievementItem[] {
  if (category === 'All') {
    return achievements;
  }
  return achievements.filter((item) => item.category === category);
}

export function getAchievementCategories(achievements: AchievementItem[]): string[] {
  const seen = new Set<string>();
  achievements.forEach((item) => {
    if (item.category.trim()) {
      seen.add(item.category);
    }
  });
  return ['All', ...Array.from(seen)];
}

export function filterGallery(gallery: GalleryItem[], category: string): GalleryItem[] {
  if (category === 'All') {
    return gallery;
  }
  return gallery.filter((item) => item.category === category);
}

export function getGalleryCategories(gallery: GalleryItem[]): string[] {
  const seen = new Set<string>();
  gallery.forEach((item) => {
    if (item.category.trim()) {
      seen.add(item.category);
    }
  });
  return ['All', ...Array.from(seen)];
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please provide a subject line.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  } else if (values.message.trim().length < 15) {
    errors.message = 'Message must be at least 15 characters so we can respond accurately.';
  }

  return errors;
}

export function hasContactErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function formatPageTitle(pageTitle: string | undefined, facultyName: string): string {
  if (!pageTitle) {
    return `${facultyName} — Academic Faculty Portfolio`;
  }
  return `${pageTitle} | ${facultyName}`;
}
