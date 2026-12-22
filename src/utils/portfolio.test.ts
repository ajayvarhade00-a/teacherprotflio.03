import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterAchievements,
  filterCourses,
  filterGallery,
  filterPublications,
  formatPageTitle,
  getAchievementCategories,
  getCourseLevels,
  getGalleryCategories,
  getPublicationTypes,
  hasContactErrors,
  validateContactForm,
} from './portfolio';
import { teacherData } from '../data/teacherData';

test('filterPublications narrows by type and search text', () => {
  const allJournals = filterPublications(teacherData.publications, 'Journal Article', '');
  assert.ok(allJournals.length >= 1);
  assert.ok(allJournals.every((item) => item.type === 'Journal Article'));

  const byYear = filterPublications(teacherData.publications, 'All', '2025');
  assert.equal(byYear.length, 1);
  assert.equal(byYear[0].year, '2025');

  const noMatch = filterPublications(teacherData.publications, 'All', 'nonexistent-keyword-xyz');
  assert.equal(noMatch.length, 0);
});

test('getPublicationTypes returns All followed by unique types', () => {
  const types = getPublicationTypes(teacherData.publications);
  assert.equal(types[0], 'All');
  assert.equal(new Set(types).size, types.length);
  assert.ok(types.includes('Journal Article'));
  assert.ok(types.includes('Book Chapter'));
});

test('filterCourses and getCourseLevels group courses accurately', () => {
  const levels = getCourseLevels(teacherData.courses);
  assert.equal(levels[0], 'All');
  assert.ok(levels.includes('Undergraduate'));
  assert.ok(levels.includes('Postgraduate'));

  const undergrad = filterCourses(teacherData.courses, 'Undergraduate');
  assert.ok(undergrad.length >= 1);
  assert.ok(undergrad.every((c) => c.level === 'Undergraduate'));
});

test('filterAchievements and getAchievementCategories work cleanly', () => {
  const categories = getAchievementCategories(teacherData.achievements);
  assert.equal(categories[0], 'All');
  const fdps = filterAchievements(teacherData.achievements, 'FDP');
  assert.ok(fdps.length >= 1);
  assert.ok(fdps.every((item) => item.category === 'FDP'));
});

test('filterGallery and getGalleryCategories work cleanly', () => {
  const categories = getGalleryCategories(teacherData.gallery);
  assert.equal(categories[0], 'All');
  const campus = filterGallery(teacherData.gallery, 'Campus Life');
  assert.ok(campus.length >= 1);
  assert.ok(campus.every((item) => item.category === 'Campus Life'));
});

test('validateContactForm enforces required fields, email format, and message length', () => {
  const emptyErrors = validateContactForm({
    fullName: '',
    email: '',
    subject: '',
    inquiryType: 'Academic',
    message: '',
  });
  assert.equal(hasContactErrors(emptyErrors), true);
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.subject);
  assert.ok(emptyErrors.message);

  const invalidEmailErrors = validateContactForm({
    fullName: 'Ada Lovelace',
    email: 'not-an-email',
    subject: 'Course Inquiry',
    inquiryType: 'Student Advising',
    message: 'Requesting office hours appointment next week.',
  });
  assert.ok(invalidEmailErrors.email);
  assert.equal(invalidEmailErrors.fullName, undefined);

  const shortMessageErrors = validateContactForm({
    fullName: 'Ada Lovelace',
    email: 'ada@university.edu',
    subject: 'Hello',
    inquiryType: 'Academic',
    message: 'Too short',
  });
  assert.ok(shortMessageErrors.message);

  const validErrors = validateContactForm({
    fullName: 'Ada Lovelace',
    email: 'ada@university.edu',
    subject: 'Research Collaboration',
    inquiryType: 'Research',
    message: 'I would like to discuss a joint seminar on computational history.',
  });
  assert.equal(hasContactErrors(validErrors), false);
});

test('formatPageTitle formats route titles with faculty name', () => {
  assert.equal(
    formatPageTitle('About Me', '[Teacher Full Name]'),
    'About Me | [Teacher Full Name]'
  );
  assert.equal(
    formatPageTitle(undefined, '[Teacher Full Name]'),
    '[Teacher Full Name] — Academic Faculty Portfolio'
  );
});

test('teacherData exposes all 8 navigation routes', () => {
  const expectedPaths = [
    '/',
    '/about',
    '/education',
    '/teaching',
    '/research',
    '/achievements',
    '/students',
    '/contact',
  ];
  assert.deepEqual(
    teacherData.navigation.map((item) => item.path),
    expectedPaths
  );
});
