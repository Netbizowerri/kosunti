import { FormEvent, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { focusFirstInvalid } from '../utils/formValidation';
import {
  FLUTTERWAVE_DONATION_URL,
  FOUNDATION_CONTACT,
} from '../data/foundationData';

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  organisation: string;
  country: string;
  subject: string;
  message: string;
}

const INQUIRY_SUBJECTS = [
  'General inquiries',
  'Donations and financial support',
  'Corporate partnerships and sponsorships',
  'Grant and development opportunities',
  'Volunteer applications',
  'Humanitarian assistance',
  'Education and healthcare support',
  'Youth and women empowerment',
  'Prison care and welfare initiatives',
  'Community development projects',
];

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormState>({
    fullName: '',
    email: '',
    phone: '',
    organisation: '',
    country: 'Nigeria',
    subject: 'General inquiries',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Native constraint validation is the source of truth. Removing `novalidate`
  // lets the browser mark each failing field; we then route focus to the first
  // one so its error is announced.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formEl = formRef.current;
    if (!formEl) return;

    if (!formEl.checkValidity()) {
      focusFirstInvalid(formEl);
      return;
    }

    setSubmitted(true);
  }

  return (
    <div>
      <PageHeader
        kicker="Contact Koseunti Impact Foundation"
        title="We Would Love to Hear From You"
        lead="At Koseunti Impact Foundation, we welcome inquiries, partnerships, donations, volunteer support and opportunities to work together to improve the lives of vulnerable individuals and communities. Whether you are an individual seeking assistance, a prospective donor, a corporate organisation, a development partner or a volunteer, we would be happy to hear from you."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
        meta={[FOUNDATION_CONTACT.motto]}
      />

      <section className="bg-pattern-archival-grid">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Get In Touch & Physical Locations */}
            <div className="min-w-0 space-y-8 lg:col-span-5">
              <div>
                <p className="text-xs font-medium tracking-wider text-[#14532D]">
                  Get In Touch
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
                  Official Contact &amp; Locations
                </h2>
              </div>

              <div className="divide-y divide-[#E2DDD3] border-y border-[#E2DDD3] bg-[#FFFFFF]/90 px-4 sm:px-5">
                <div className="py-5">
                  <dl className="space-y-3 text-sm">
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                      <dt className="text-xs text-[#6D716C]">Organisation</dt>
                      <dd className="font-medium text-[#171917]">
                        {FOUNDATION_CONTACT.organisationName}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                      <dt className="text-xs text-[#6D716C]">Founder/President</dt>
                      <dd className="font-medium text-[#171917]">
                        {FOUNDATION_CONTACT.founderName}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                      <dt className="text-xs text-[#6D716C]">Telephone</dt>
                      <dd className="font-mono text-xs font-medium text-[#171917] tabular-nums">
                        {FOUNDATION_CONTACT.phone}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                      <dt className="text-xs text-[#6D716C]">Email</dt>
                      <dd className="break-all font-medium text-[#14532D] sm:break-normal">
                        {FOUNDATION_CONTACT.email}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                      <dt className="text-xs text-[#6D716C]">Website</dt>
                      <dd className="text-sm font-medium text-[#14532D]">
                        <a
                          href={`https://${FOUNDATION_CONTACT.websiteStatus}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          {FOUNDATION_CONTACT.websiteStatus}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="py-5">
                  <p className="font-mono text-xs text-[#14532D]">
                    01 · {FOUNDATION_CONTACT.lagosOffice.label}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#171917]">
                    {FOUNDATION_CONTACT.lagosOffice.addressLine1}
                  </p>
                  <p className="text-sm text-[#4A4E4A]">
                    {FOUNDATION_CONTACT.lagosOffice.addressLine2}
                  </p>
                </div>

                <div className="py-5">
                  <p className="font-mono text-xs text-[#14532D]">
                    02 · {FOUNDATION_CONTACT.ogunLocation.label}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#171917]">
                    {FOUNDATION_CONTACT.ogunLocation.addressLine1}
                  </p>
                  <p className="text-sm text-[#4A4E4A]">
                    {FOUNDATION_CONTACT.ogunLocation.addressLine2}
                  </p>
                </div>
              </div>

              <div className="border border-[#E2DDD3] bg-[#F3EFE8] p-5 sm:p-6">
                <h3 className="font-serif text-lg font-semibold text-[#171917]">
                  Support Our Mission
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4A4E4A]">
                  Your donation, partnership, volunteer service or simple act of
                  kindness can help us bring hope to people and communities in
                  need.
                </p>
                <div className="mt-4 border-t border-[#E2DDD3] pt-3 text-xs text-[#4A4E4A]">
                  <p>
                    <strong className="text-[#171917]">Bank:</strong>{' '}
                    {FOUNDATION_CONTACT.bankAccount.bankName}
                  </p>
                  <p className="mt-0.5">
                    <strong className="text-[#171917]">Account Name:</strong>{' '}
                    {FOUNDATION_CONTACT.bankAccount.accountName}
                  </p>
                  <p className="mt-0.5 font-mono">
                    <strong className="font-sans text-[#171917]">
                      Account Number:
                    </strong>{' '}
                    {FOUNDATION_CONTACT.bankAccount.accountNumber}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={FLUTTERWAVE_DONATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-btn inline-flex min-h-[38px] items-center justify-center rounded-sm bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF9F5] hover:bg-[#0F3F22]"
                  >
                    Donate Now
                  </a>
                  <Link
                    to="/partners-sponsors"
                    className="interactive-btn-ghost inline-flex min-h-[38px] items-center justify-center rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#171917] hover:border-[#14532D]"
                  >
                    Partner With Us
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Exact 8-Field Contact Form & Confirmation */}
            <div className="min-w-0 lg:col-span-7">
              <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-5 sm:p-8">
                {submitted ? (
                  <div className="py-6">
                    <div className="flex items-center gap-3 text-[#14532D]">
                      <CheckCircle2
                        className="h-6 w-6 shrink-0"
                        aria-hidden="true"
                      />
                      <h2 className="font-serif text-2xl font-semibold text-[#171917]">
                        Message Received
                      </h2>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#4A4E4A] sm:text-base">
                      Thank you for contacting Koseunti Impact Foundation. Your
                      message has been received. We appreciate your interest and
                      someone from our team will respond as soon as possible.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          fullName: '',
                          email: '',
                          phone: '',
                          organisation: '',
                          country: 'Nigeria',
                          subject: 'General inquiries',
                          message: '',
                        });
                      }}
                      className="interactive-btn-ghost mt-6 rounded-sm border border-[#14532D] px-5 py-2.5 text-sm font-medium text-[#14532D] hover:bg-[#EDF4EF]"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-[#171917]">
                        Send Us a Message
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#6D716C]">
                        We welcome messages concerning general inquiries,
                        donations, corporate partnerships, grants, volunteer
                        applications, humanitarian assistance, education,
                        healthcare, youth and women empowerment, prison care,
                        and community development.
                      </p>
                      <p className="mt-1.5 text-xs text-[#6D716C]">
                        Fields marked{' '}
                        <span aria-hidden="true">*</span>
                        <span className="visually-hidden">asterisk</span> are
                        required.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Full Name <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          required
                          maxLength={100}
                          data-error="contact-name-error"
                          aria-invalid="false"
                          value={form.fullName}
                          onChange={(e) =>
                            setForm({ ...form, fullName: e.target.value })
                          }
                          placeholder="Your full name"
                          className="mt-1.5 min-h-[48px] w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                        />
                        <p id="contact-name-error" className="field-error">
                          <AlertCircle
                            className="mr-1 inline h-3.5 w-3.5 align-text-bottom"
                            aria-hidden="true"
                          />
                          Please enter your full name.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Email Address <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          data-error="contact-email-error"
                          aria-invalid="false"
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          placeholder="you@example.com"
                          className="mt-1.5 min-h-[48px] w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                        />
                        <p id="contact-email-error" className="field-error">
                          <AlertCircle
                            className="mr-1 inline h-3.5 w-3.5 align-text-bottom"
                            aria-hidden="true"
                          />
                          Please enter a valid email address.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Phone Number <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          required
                          data-error="contact-phone-error"
                          aria-invalid="false"
                          value={form.phone}
                          onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                          }
                          placeholder="+234 ..."
                          className="mt-1.5 min-h-[48px] w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                        />
                        <p id="contact-phone-error" className="field-error">
                          <AlertCircle
                            className="mr-1 inline h-3.5 w-3.5 align-text-bottom"
                            aria-hidden="true"
                          />
                          Please provide your phone number.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-org"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Organisation (Optional)
                        </label>
                        <input
                          id="contact-org"
                          name="organisation"
                          type="text"
                          autoComplete="organization"
                          value={form.organisation}
                          onChange={(e) =>
                            setForm({ ...form, organisation: e.target.value })
                          }
                          placeholder="Company, NGO, or community group"
                          className="mt-1.5 min-h-[48px] w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-country"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Country <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-country"
                          name="country"
                          type="text"
                          autoComplete="country-name"
                          required
                          data-error="contact-country-error"
                          aria-invalid="false"
                          value={form.country}
                          onChange={(e) =>
                            setForm({ ...form, country: e.target.value })
                          }
                          placeholder="Nigeria"
                          className="mt-1.5 min-h-[48px] w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                        />
                        <p id="contact-country-error" className="field-error">
                          <AlertCircle
                            className="mr-1 inline h-3.5 w-3.5 align-text-bottom"
                            aria-hidden="true"
                          />
                          Please provide your country.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Subject of Inquiry <span aria-hidden="true">*</span>
                        </label>
                        <select
                          id="contact-subject"
                          name="subject"
                          required
                          data-error="contact-subject-error"
                          aria-invalid="false"
                          value={form.subject}
                          onChange={(e) =>
                            setForm({ ...form, subject: e.target.value })
                          }
                          className="mt-1.5 min-h-[48px] w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                        >
                          {INQUIRY_SUBJECTS.map((topic) => (
                            <option key={topic} value={topic}>
                              {topic}
                            </option>
                          ))}
                        </select>
                        <p id="contact-subject-error" className="field-error">
                          <AlertCircle
                            className="mr-1 inline h-3.5 w-3.5 align-text-bottom"
                            aria-hidden="true"
                          />
                          Please choose a subject.
                        </p>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#171917]"
                      >
                        Message <span aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        minLength={10}
                        data-error="contact-message-error"
                        aria-invalid="false"
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        placeholder="Write your inquiry, partnership request, or volunteer interest..."
                        className="mt-1.5 w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                      />
                      <p id="contact-message-error" className="field-error">
                        <AlertCircle
                          className="mr-1 inline h-3.5 w-3.5 align-text-bottom"
                          aria-hidden="true"
                        />
                        Please enter a message of at least 10 characters.
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="interactive-btn inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#14532D] px-6 py-3 text-sm font-medium text-[#FBF9F5] hover:bg-[#0F3F22] whitespace-nowrap sm:w-auto"
                    >
                      Submit Message
                    </button>

                    <p className="text-xs leading-relaxed text-[#6D716C]">
                      Personal details submitted here are processed solely to
                      respond to your enquiry under our{' '}
                      <Link
                        to="/privacy-policy"
                        className="font-medium text-[#14532D] underline"
                      >
                        Privacy Policy (NDPA 2023)
                      </Link>{' '}
                      and{' '}
                      <Link
                        to="/terms-of-use"
                        className="font-medium text-[#14532D] underline"
                      >
                        Terms of Use
                      </Link>
                      . To report a safeguarding concern confidentially, see our{' '}
                      <Link
                        to="/safeguarding-policy"
                        className="font-medium text-[#14532D] underline"
                      >
                        Safeguarding Policy
                      </Link>
                      .
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
