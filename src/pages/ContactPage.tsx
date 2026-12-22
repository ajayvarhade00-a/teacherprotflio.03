import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { teacherData } from '../data/teacherData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  hasContactErrors,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolio';
import PageHeader from '../components/PageHeader';

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  subject: '',
  inquiryType: 'Student Advising',
  message: '',
};

const INQUIRY_OPTIONS = [
  'Student Advising',
  'Research Collaboration',
  'Invited Lecture / Seminar',
  'General Department Inquiry',
];

export default function ContactPage() {
  useDocumentMeta(
    'Contact',
    `Official contact details, office hours, college address, and correspondence form for ${teacherData.profile.fullName}.`
  );

  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    email: string;
    inquiryType: string;
  } | null>(null);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);

    if (hasContactErrors(validationErrors)) {
      setSubmittedRecord(null);
      return;
    }

    setSubmittedRecord({
      name: values.fullName.trim(),
      email: values.email.trim(),
      inquiryType: values.inquiryType,
    });
    setValues(INITIAL_VALUES);
  };

  return (
    <div>
      <PageHeader
        kicker="Correspondence"
        title="Contact"
        description="Official academic contact details, college address, office hours, and a direct inquiry form for students, colleagues, and institutions."
      />

      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="font-serif text-[28px] font-medium text-[#10233F] pb-4 border-b border-[#E4DFD4]">
                Office Information
              </h2>
              <div className="mt-6 space-y-5 text-[15px] text-[#34445B]">
                <div className="flex items-start gap-3">
                  <Mail
                    className="h-4 w-4 text-[#8A6421] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[12px] font-semibold tracking-[0.05em] uppercase text-[#5F6E82]">
                      Official Email
                    </p>
                    <p className="mt-0.5 text-[#10233F] font-medium break-all">
                      {teacherData.contact.email}
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-[#5F6E82] break-all">
                      {teacherData.contact.secondaryEmail}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="h-4 w-4 text-[#8A6421] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[12px] font-semibold tracking-[0.05em] uppercase text-[#5F6E82]">
                      Office Telephone
                    </p>
                    <p className="mt-0.5 text-[#10233F] font-medium font-mono text-[14px]">
                      {teacherData.contact.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="h-4 w-4 text-[#8A6421] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[12px] font-semibold tracking-[0.05em] uppercase text-[#5F6E82]">
                      Office Hours
                    </p>
                    <p className="mt-0.5 text-[#10233F]">
                      {teacherData.profile.officeHours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="h-4 w-4 text-[#8A6421] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[12px] font-semibold tracking-[0.05em] uppercase text-[#5F6E82]">
                      College Address
                    </p>
                    <address className="mt-0.5 not-italic space-y-0.5 text-[#10233F]">
                      {teacherData.contact.officeAddress.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </address>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Profiles */}
            <div className="pt-6 border-t border-[#E4DFD4]">
              <h3 className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#5F6E82]">
                Academic & Social Profiles
              </h3>
              <ul className="mt-4 divide-y divide-[#ECE7DC]">
                {teacherData.socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between py-3 text-[14.5px] font-medium text-[#10233F] hover:text-[#8A6421] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7 border border-[#E4DFD4] bg-[#FFFFFF] p-7 sm:p-10">
            <h2 className="font-serif text-[28px] font-medium text-[#10233F]">
              Send a Message
            </h2>
            <p className="mt-2 text-[14.5px] text-[#5F6E82]">
              Complete the form below to compose an academic inquiry. Required fields are marked.
            </p>

            {submittedRecord && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 flex items-start gap-3 border border-[#C9B996] bg-[#F6F0E4] p-4 text-[14px] text-[#10233F]"
              >
                <CheckCircle2
                  className="h-5 w-5 text-[#8A6421] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">Message validated and ready (Demo Mode)</p>
                  <p className="mt-1 text-[#34445B]">
                    Thank you, {submittedRecord.name}. Your{' '}
                    {submittedRecord.inquiryType.toLowerCase()} inquiry from{' '}
                    <span className="font-medium">{submittedRecord.email}</span> has been
                    recorded in this template preview. Connect a backend or form endpoint
                    (such as Formspree or EmailJS) to deliver messages in production.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-[13px] font-medium text-[#10233F] mb-1.5"
                  >
                    Full Name <span className="text-[#8A6421]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={values.fullName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    className={`h-[44px] w-full rounded-sm border bg-[#FAF9F6] px-3.5 text-[14.5px] text-[#10233F] focus:bg-[#FFFFFF] focus:outline-none ${
                      errors.fullName
                        ? 'border-[#9A3412]'
                        : 'border-[#CEC7B7] focus:border-[#10233F]'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="mt-1.5 text-[12.5px] text-[#9A3412]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[13px] font-medium text-[#10233F] mb-1.5"
                  >
                    Email Address <span className="text-[#8A6421]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`h-[44px] w-full rounded-sm border bg-[#FAF9F6] px-3.5 text-[14.5px] text-[#10233F] focus:bg-[#FFFFFF] focus:outline-none ${
                      errors.email
                        ? 'border-[#9A3412]'
                        : 'border-[#CEC7B7] focus:border-[#10233F]'
                    }`}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-[12.5px] text-[#9A3412]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="inquiryType"
                    className="block text-[13px] font-medium text-[#10233F] mb-1.5"
                  >
                    Inquiry Category
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={values.inquiryType}
                    onChange={handleChange}
                    className="h-[44px] w-full rounded-sm border border-[#CEC7B7] bg-[#FAF9F6] px-3.5 text-[14.5px] text-[#10233F] focus:border-[#10233F] focus:bg-[#FFFFFF] focus:outline-none"
                  >
                    {INQUIRY_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-[13px] font-medium text-[#10233F] mb-1.5"
                  >
                    Subject <span className="text-[#8A6421]">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                    className={`h-[44px] w-full rounded-sm border bg-[#FAF9F6] px-3.5 text-[14.5px] text-[#10233F] focus:bg-[#FFFFFF] focus:outline-none ${
                      errors.subject
                        ? 'border-[#9A3412]'
                        : 'border-[#CEC7B7] focus:border-[#10233F]'
                    }`}
                  />
                  {errors.subject && (
                    <p id="subject-error" className="mt-1.5 text-[12.5px] text-[#9A3412]">
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-[13px] font-medium text-[#10233F] mb-1.5"
                >
                  Message <span className="text-[#8A6421]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`w-full rounded-sm border bg-[#FAF9F6] px-3.5 py-2.5 text-[14.5px] text-[#10233F] focus:bg-[#FFFFFF] focus:outline-none resize-y ${
                    errors.message
                      ? 'border-[#9A3412]'
                      : 'border-[#CEC7B7] focus:border-[#10233F]'
                  }`}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-[12.5px] text-[#9A3412]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center bg-[#10233F] text-[#FAF9F6] px-7 py-3 text-[14px] font-medium rounded-sm hover:bg-[#1D3557] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A6421]"
                >
                  Send Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Google Maps Location Placeholder */}
        <div className="mt-16 pt-12 border-t border-[#E4DFD4]">
          <h2 className="font-serif text-[28px] font-medium text-[#10233F]">
            Campus Location
          </h2>
          <p className="mt-1.5 text-[14px] text-[#5F6E82]">
            {teacherData.contact.mapNote}
          </p>

          {teacherData.contact.mapEmbedUrl ? (
            <div className="mt-6 border border-[#E4DFD4] bg-[#FFFFFF] overflow-hidden aspect-[16/7]">
              <iframe
                title={`${teacherData.profile.college} campus map`}
                src={teacherData.contact.mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : (
            <div className="mt-6 border border-[#E4DFD4] bg-[#F3F0EA] px-6 py-16 text-center">
              <MapPin
                className="h-7 w-7 text-[#8A6421] mx-auto mb-3"
                aria-hidden="true"
              />
              <p className="font-serif text-[24px] font-medium text-[#10233F]">
                {teacherData.contact.mapLabel}
              </p>
              <p className="mt-2 text-[14px] text-[#34445B]">
                {teacherData.profile.college} · {teacherData.profile.campusCity}
              </p>
              <p className="mt-3 text-[12.5px] font-mono text-[#5F6E82]">
                contact.mapEmbedUrl in src/data/teacherData.js
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
