import { FormEvent, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ExternalLink } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { focusFirstInvalid } from '../utils/formValidation';
import {
  FLUTTERWAVE_DONATION_URL,
  FOUNDATION_CONTACT,
  PARTNER_ORGANISATION_TYPES,
  PROGRAMMES,
} from '../data/foundationData';

interface PartnerFormState {
  organizationName: string;
  contactName: string;
  email: string;
  phone: string;
  partnerType: string;
  programmeInterest: string;
  proposalSummary: string;
}

export default function PartnersSponsorsPage() {
  const [form, setForm] = useState<PartnerFormState>({
    organizationName: '',
    contactName: '',
    email: '',
    phone: '',
    partnerType: 'Corporate organisation',
    programmeInterest: 'All Foundation Programmes',
    proposalSummary: '',
  });
  const formRef = useRef<HTMLFormElement>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formEl = formRef.current;
    if (!formEl) return;

    // Native constraint validation reports the error; move focus to the first
    // invalid control so its message is announced.
    if (!formEl.checkValidity()) {
      focusFirstInvalid(formEl);
      return;
    }

    const refNumber = `KIF-PART-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refNumber);
  }

  return (
    <div>
      <PageHeader
        kicker="Partner With Us"
        title="Partners and Sponsors"
        lead="We believe that working together creates greater opportunities to serve humanity. If you represent a company, foundation, NGO, government agency, institution or philanthropic organisation, we welcome the opportunity to discuss meaningful collaboration."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Partners and Sponsors' },
        ]}
        meta={[
          'Local & International Collaboration',
          'Lagos State & Ogun State, Nigeria',
        ]}
      />

      {/* Action Strip matching requested Website Buttons */}
      <section className="border-b border-[#E2DDD3] bg-[#F3EFE8]/75">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-3 px-4 py-4 sm:px-8">
          <Link
            to="/contact"
            className="interactive-btn inline-flex min-h-[42px] items-center justify-center rounded-sm bg-[#14532D] px-5 py-2 text-xs font-semibold text-[#FBF9F5] hover:bg-[#0F3F22] whitespace-nowrap"
          >
            Contact Us
          </Link>
          <a
            href={FLUTTERWAVE_DONATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-btn-ghost inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#171917] hover:border-[#14532D] whitespace-nowrap"
          >
            <span>Donate Now</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="#partner-inquiry"
            className="interactive-btn-ghost inline-flex min-h-[42px] items-center justify-center rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#171917] hover:border-[#14532D] whitespace-nowrap"
          >
            Partner With Us
          </a>
          <Link
            to="/contact"
            className="interactive-btn-ghost inline-flex min-h-[42px] items-center justify-center rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#171917] hover:border-[#14532D] whitespace-nowrap"
          >
            Volunteer With Us
          </Link>
        </div>
      </section>

      {/* Who We Partner With & Banking/Support Channel */}
      <section className="bg-pattern-archival-grid border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                Our Commitment to Partnerships
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
                Collaborative Humanitarian Development
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4E4A]">
                We recognise that sustainable humanitarian development requires
                collaboration. We welcome partnerships with international
                development organisations, charitable foundations, corporate
                institutions, government agencies, philanthropists, volunteers
                and individuals who share our commitment to improving lives.
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#4A4E4A]">
                Together, we can reach more people, strengthen communities and
                create lasting impact across Lagos State and Ogun State,
                Nigeria.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PARTNER_ORGANISATION_TYPES.map((type, idx) => (
                  <div
                    key={type}
                    className="interactive-card flex items-center gap-3 border border-[#E2DDD3] bg-[#FFFFFF] p-4"
                  >
                    <span className="font-mono text-xs text-[#14532D] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-medium text-[#171917]">
                      {type}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <aside className="min-w-0 lg:col-span-5">
              <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-6 sm:p-8">
                <p className="text-xs font-medium tracking-wider text-[#14532D]">
                  Support Our Mission
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#171917]">
                  Direct Partner &amp; Sponsor Remittance
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4E4A]">
                  Your donation, partnership, volunteer service or simple act of
                  kindness can help us bring hope to people and communities in
                  need.
                </p>

                <dl className="mt-5 space-y-2.5 border-y border-[#E2DDD3] py-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#6D716C]">Bank</dt>
                    <dd className="font-medium text-[#171917]">
                      {FOUNDATION_CONTACT.bankAccount.bankName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6D716C]">Account Name</dt>
                    <dd className="font-medium text-[#171917]">
                      {FOUNDATION_CONTACT.bankAccount.accountName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6D716C]">Account Number</dt>
                    <dd className="font-mono text-base font-semibold text-[#14532D]">
                      {FOUNDATION_CONTACT.bankAccount.accountNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6D716C]">
                      International Donations
                    </dt>
                    <dd className="text-xs text-[#4A4E4A]">
                      Through our approved{' '}
                      <a
                        href={FLUTTERWAVE_DONATION_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#14532D] underline"
                      >
                        Flutterwave donation platform
                      </a>
                      .
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <Link
                    to="/donate"
                    className="interactive-btn inline-flex min-h-[42px] flex-1 items-center justify-center rounded-sm bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF9F5] hover:bg-[#0F3F22]"
                  >
                    Donate &amp; Sponsor
                  </Link>
                  <Link
                    to="/contact"
                    className="interactive-btn-ghost inline-flex min-h-[42px] flex-1 items-center justify-center rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-4 py-2 text-xs font-semibold text-[#171917] hover:bg-[#F3EFE8]"
                  >
                    Volunteer With Us
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Partnership Inquiry Form */}
      <section id="partner-inquiry" className="bg-pattern-paper-dots scroll-mt-20">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-5">
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                Start a Conversation
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
                Discuss Meaningful Collaboration
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A4E4A] sm:text-base">
                Share your organisation’s focus and preferred programme area.
                Our team will review your proposal and follow up promptly.
              </p>

              <div className="mt-8 border-t border-[#E2DDD3] pt-6 text-sm text-[#4A4E4A]">
                <p className="font-semibold text-[#171917]">
                  Direct Foundation Contact
                </p>
                <p className="mt-1 break-all font-medium text-[#14532D] sm:break-normal">
                  {FOUNDATION_CONTACT.email}
                </p>
                <p className="mt-1 font-mono text-xs text-[#171917]">
                  {FOUNDATION_CONTACT.phone}
                </p>
                <p className="mt-2 text-xs text-[#6D716C]">
                  Lagos &amp; Ogun States, Nigeria
                </p>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-5 sm:p-8">
                {submittedRef ? (
                  <div className="py-6">
                    <div className="flex items-center gap-3 text-[#14532D]">
                      <CheckCircle2
                        className="h-6 w-6 shrink-0"
                        aria-hidden="true"
                      />
                      <h3 className="font-serif text-2xl font-semibold text-[#171917]">
                        Partnership Inquiry Received
                      </h3>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#4A4E4A]">
                      Thank you for contacting Koseunti Impact Foundation,{' '}
                      <strong className="text-[#171917]">
                        {form.contactName}
                      </strong>{' '}
                      ({form.organizationName}). Your partnership inquiry has
                      been recorded under reference{' '}
                      <span className="font-mono font-semibold text-[#14532D]">
                        {submittedRef}
                      </span>{' '}
                      and someone from our team will respond as soon as
                      possible.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setForm({
                          organizationName: '',
                          contactName: '',
                          email: '',
                          phone: '',
                          partnerType: 'Corporate organisation',
                          programmeInterest: 'All Foundation Programmes',
                          proposalSummary: '',
                        });
                      }}
                      className="interactive-btn-ghost mt-6 rounded-sm border border-[#14532D] px-5 py-2.5 text-sm font-medium text-[#14532D] hover:bg-[#EDF4EF]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="partner-org"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Organisation / Institution Name{" "}
                          <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="partner-org"
                          data-error="partner-org-error"
                          aria-invalid="false"
                          aria-describedby="partner-org-error"
                          name="organisationName"
                          type="text"
                          autoComplete="organization"
                          required
                          value={form.organizationName}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              organizationName: e.target.value,
                            })
                          }
                          placeholder="Company, foundation, or agency"
                          className="mt-1.5 w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                        />
                        <p id="partner-org-error" className="field-error">
                          <AlertCircle
                            className="mr-1 inline h-3.5 w-3.5 align-text-bottom"
                            aria-hidden="true"
                          />
                          Please enter your organisation or institution name.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="partner-contact"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Contact Person{" "}
                          <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="partner-contact"
                          data-error="partner-contact-error"
                          aria-invalid="false"
                          aria-describedby="partner-contact-error"
                          name="contactName"
                          type="text"
                          autoComplete="name"
                          required
                          value={form.contactName}
                          onChange={(e) =>
                            setForm({ ...form, contactName: e.target.value })
                          }
                          placeholder="Full name"
                          className="mt-1.5 w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                        />
                        <p id="partner-contact-error" className="field-error">
                          <AlertCircle
                            className="mr-1 inline h-3.5 w-3.5 align-text-bottom"
                            aria-hidden="true"
                          />
                          Please enter a contact person.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="partner-email"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Email Address{" "}
                          <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="partner-email"
                          data-error="partner-email-error"
                          aria-invalid="false"
                          aria-describedby="partner-email-error"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          placeholder="name@organisation.org"
                          className="mt-1.5 w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                        />
                        <p id="partner-email-error" className="field-error">
                          <AlertCircle
                            className="mr-1 inline h-3.5 w-3.5 align-text-bottom"
                            aria-hidden="true"
                          />
                          Please enter an email address.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="partner-phone"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Phone Number
                        </label>
                        <input
                          id="partner-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                          }
                          placeholder="+234 ..."
                          className="mt-1.5 w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="partner-type"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Organisation Type
                        </label>
                        <select
                          id="partner-type"
                          name="partnerType"
                          value={form.partnerType}
                          onChange={(e) =>
                            setForm({ ...form, partnerType: e.target.value })
                          }
                          className="mt-1.5 w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                        >
                          <option>International foundation</option>
                          <option>Corporate organisation</option>
                          <option>Government institution</option>
                          <option>Development agency</option>
                          <option>NGO / Philanthropic organisation</option>
                          <option>Church / Community organisation</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="partner-programme"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Programme Area of Interest
                        </label>
                        <select
                          id="partner-programme"
                          name="programmeInterest"
                          value={form.programmeInterest}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              programmeInterest: e.target.value,
                            })
                          }
                          className="mt-1.5 w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                        >
                          <option>All Foundation Programmes</option>
                          {PROGRAMMES.map((p) => (
                            <option key={p.id} value={p.title}>
                              {p.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="partner-summary"
                        className="block text-xs font-semibold text-[#171917]"
                      >
                        Collaboration Overview{" "}
                          <span aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="partner-summary"
                        data-error="partner-summary-error"
                        aria-invalid="false"
                        aria-describedby="partner-summary-error"
                        name="proposalSummary"
                        rows={4}
                        required
                        minLength={15}
                        value={form.proposalSummary}
                        onChange={(e) =>
                          setForm({ ...form, proposalSummary: e.target.value })
                        }
                        placeholder="Describe your partnership, sponsorship, or grant collaboration goals..."
                        className="mt-1.5 w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                      />
                        <p id="partner-summary-error" className="field-error">
                          <AlertCircle
                            className="mr-1 inline h-3.5 w-3.5 align-text-bottom"
                            aria-hidden="true"
                          />
                          Please describe how you would like to collaborate (at least 15 characters).
                        </p>
                    </div>

                    <button
                      type="submit"
                      className="interactive-btn inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#14532D] px-6 py-3 text-sm font-medium text-[#FBF9F5] hover:bg-[#0F3F22] whitespace-nowrap sm:w-auto"
                    >
                      Submit Partnership Inquiry
                    </button>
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
