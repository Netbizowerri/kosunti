import { FormEvent, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { AlertCircle, Check, CheckCircle2, Copy, ExternalLink } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { SPRING_SNAPPY } from '../components/MotionPrimitives';
import { focusFirstInvalid } from '../utils/formValidation';
import {
  FLUTTERWAVE_DONATION_URL,
  FOUNDATION_CONTACT,
  FOUNDATION_IMAGES,
  PROGRAMMES,
} from '../data/foundationData';

type CurrencyCode = 'NGN' | 'USD' | 'GBP' | 'EUR';

const CURRENCY_CONFIG: Record<
  CurrencyCode,
  { symbol: string; label: string; presets: number[]; defaultAmount: string }
> = {
  NGN: {
    symbol: '₦',
    label: 'NGN (₦)',
    presets: [10000, 25000, 50000, 100000, 250000],
    defaultAmount: '25000',
  },
  USD: {
    symbol: '$',
    label: 'USD ($)',
    presets: [25, 50, 100, 250, 500],
    defaultAmount: '50',
  },
  GBP: {
    symbol: '£',
    label: 'GBP (£)',
    presets: [20, 40, 80, 200, 400],
    defaultAmount: '40',
  },
  EUR: {
    symbol: '€',
    label: 'EUR (€)',
    presets: [25, 50, 100, 250, 500],
    defaultAmount: '50',
  },
};

const WHY_DONATION_MATTERS = [
  'Provide educational materials and school support for disadvantaged children.',
  'Support vulnerable individuals and families with essential needs.',
  'Assist healthcare initiatives and access to basic medical support through qualified partners.',
  'Promote skills development and economic empowerment.',
  'Support women, children and elderly people in vulnerable situations.',
  'Provide humanitarian assistance during emergencies.',
  'Support prison care, visitation and welfare initiatives, subject to correctional authorities’ approval.',
  'Improve community wellbeing through practical development initiatives.',
];

const SPONSOR_PROGRAMMES = [
  {
    id: 'education-support',
    title: 'Education Support',
    description:
      'Help disadvantaged children access learning materials and educational opportunities.',
  },
  {
    id: 'healthcare-support',
    title: 'Healthcare Support',
    description:
      'Support healthcare outreach and assistance for vulnerable individuals.',
  },
  {
    id: 'youth-women-empowerment',
    title: 'Youth and Women Empowerment',
    description:
      'Help provide skills development and opportunities for economic independence.',
  },
  {
    id: 'humanitarian-assistance',
    title: 'Humanitarian Assistance',
    description:
      'Help vulnerable families and elderly people access essential supplies and welfare support.',
  },
  {
    id: 'prison-care',
    title: 'Prison Care',
    description:
      'Support approved prison visitation, counselling and humanitarian welfare initiatives.',
  },
  {
    id: 'community-development',
    title: 'Community Development',
    description:
      'Help strengthen communities through practical support and development activities.',
  },
];

const DONOR_ACCOUNTABILITY_POINTS = [
  'Use donations for their stated humanitarian and programme purposes.',
  'Maintain appropriate records of contributions and expenditure.',
  'Document supported activities and project implementation.',
  'Provide updates and reports where applicable.',
  'Communicate responsibly with donors and partners.',
  'Respect the privacy of donors and beneficiaries.',
];

export default function DonatePage() {
  const [searchParams] = useSearchParams();
  const initialProgramme = searchParams.get('programme') || 'general';
  const bankDetailsRef = useRef<HTMLDivElement>(null);
  const sponsorSectionRef = useRef<HTMLElement>(null);

  const [fullName, setFullName] = useState('');
  const [organisationName, setOrganisationName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('Nigeria');
  const [currency, setCurrency] = useState<CurrencyCode>('NGN');
  const [amountInput, setAmountInput] = useState<string>(
    CURRENCY_CONFIG.NGN.defaultAmount
  );
  const [programmeToSupport, setProgrammeToSupport] =
    useState<string>(initialProgramme);
  const [message, setMessage] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [pledgeConfirmation, setPledgeConfirmation] = useState<{
    reference: string;
    donorName: string;
    organisationName: string;
    email: string;
    country: string;
    formattedAmount: string;
    programmeLabel: string;
  } | null>(null);

  useEffect(() => {
    const param = searchParams.get('programme');
    if (param && PROGRAMMES.some((p) => p.id === param)) {
      setProgrammeToSupport(param);
    }
  }, [searchParams]);

  function handleCurrencyChange(nextCurrency: CurrencyCode) {
    setCurrency(nextCurrency);
    setAmountInput(CURRENCY_CONFIG[nextCurrency].defaultAmount);
  }

  function handleCopy(text: string, key: string) {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  }

  const numericAmount = Number(amountInput.replace(/[^0-9.]/g, ''));
  const currencyMeta = CURRENCY_CONFIG[currency];
  const formattedAmount =
    numericAmount > 0
      ? `${currencyMeta.symbol}${numericAmount.toLocaleString()}`
      : `${currencyMeta.symbol}0`;

  const selectedProgrammeObj = SPONSOR_PROGRAMMES.find(
    (p) => p.id === programmeToSupport
  );
  const programmeLabel = selectedProgrammeObj
    ? selectedProgrammeObj.title
    : 'Where Most Needed (General Humanitarian Support)';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formEl = formRef.current;
    if (formEl && !formEl.checkValidity()) {
      focusFirstInvalid(formEl);
      return;
    }

    const ref = `KIF-DON-${Math.floor(100000 + Math.random() * 900000)}`;
    setPledgeConfirmation({
      reference: ref,
      donorName: fullName.trim(),
      organisationName: organisationName.trim(),
      email: email.trim(),
      country: country.trim(),
      formattedAmount: `${formattedAmount} (${currency})`,
      programmeLabel,
    });
  }

  return (
    <div>
      <PageHeader
        kicker="Donate to Koseunti Impact Foundation"
        title="Your Generosity Can Change Lives"
        lead="At Koseunti Impact Foundation, we believe that every act of kindness can make a meaningful difference. Your donation helps us extend hope and practical support to vulnerable children, women, families, elderly people, unemployed youths and underserved communities."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Donate' }]}
        meta={[
          'Giving Hope • Creating Impact • Transforming Lives',
          'FCMB Nigeria & Verified Flutterwave Online Donations',
        ]}
        heroImage={{
          src: FOUNDATION_IMAGES.donateHero,
          alt: 'Koseunti Impact Foundation humanitarian outreach supporting vulnerable individuals and communities',
          caption: 'Every contribution brings hope, dignity, and practical relief.',
          uncropped: true,
        }}
      />

      {/* Quick Action Bar matching requested Website Buttons */}
      <section className="border-b border-[#E2DDD3] bg-[#F3EFE8]/75">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-3 px-4 py-4 sm:px-8">
          <a
            href={FLUTTERWAVE_DONATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-btn inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm bg-[#14532D] px-5 py-2 text-xs font-semibold text-[#FBF9F5] hover:bg-[#0F3F22] whitespace-nowrap"
          >
            <span>Donate Now (Flutterwave)</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() =>
              bankDetailsRef.current?.scrollIntoView({ behavior: 'smooth' })
            }
            className="interactive-btn-ghost inline-flex min-h-[42px] items-center justify-center rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#171917] hover:border-[#14532D] whitespace-nowrap"
          >
            Bank Transfer Details
          </button>
          <button
            type="button"
            onClick={() =>
              sponsorSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
            }
            className="interactive-btn-ghost inline-flex min-h-[42px] items-center justify-center rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#171917] hover:border-[#14532D] whitespace-nowrap"
          >
            Sponsor a Programme
          </button>
          <Link
            to="/partners-sponsors"
            className="interactive-btn-ghost inline-flex min-h-[42px] items-center justify-center rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#171917] hover:border-[#14532D] whitespace-nowrap"
          >
            Become a Partner
          </Link>
          <Link
            to="/contact"
            className="interactive-btn-ghost inline-flex min-h-[42px] items-center justify-center rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#171917] hover:border-[#14532D] whitespace-nowrap"
          >
            Contact Us
          </Link>
        </div>
      </section>

      {/* Main Donation Section: Optional Donation Form + Official Payment Channels */}
      <section className="bg-pattern-paper-dots border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Optional 10-Field Donation Form & Confirmation */}
            <div className="min-w-0 lg:col-span-7">
              <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-5 sm:p-8">
                {pledgeConfirmation ? (
                  <div className="py-4">
                    <div className="flex items-center gap-3 text-[#14532D]">
                      <CheckCircle2
                        className="h-6 w-6 shrink-0"
                        aria-hidden="true"
                      />
                      <h2 className="font-serif text-2xl font-semibold text-[#171917]">
                        Donation Details Confirmed
                      </h2>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#4A4E4A]">
                      Thank you,{' '}
                      <strong className="text-[#171917]">
                        {pledgeConfirmation.donorName}
                      </strong>
                      . Your generous contribution intention has been recorded
                      with reference{' '}
                      <span className="font-mono font-semibold text-[#14532D]">
                        {pledgeConfirmation.reference}
                      </span>
                      . To complete your gift securely, proceed to our verified
                      Flutterwave donation page below or use our official FCMB
                      bank transfer details.
                    </p>

                    <dl className="mt-6 divide-y divide-[#E2DDD3] border-y border-[#E2DDD3] text-sm">
                      <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                        <dt className="text-[#6D716C]">Reference</dt>
                        <dd className="font-mono font-semibold text-[#14532D]">
                          {pledgeConfirmation.reference}
                        </dd>
                      </div>
                      <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                        <dt className="text-[#6D716C]">Donation Amount</dt>
                        <dd className="font-mono font-medium text-[#171917] tabular-nums">
                          {pledgeConfirmation.formattedAmount}
                        </dd>
                      </div>
                      <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                        <dt className="text-[#6D716C]">Programme to Support</dt>
                        <dd className="break-words font-medium text-[#171917]">
                          {pledgeConfirmation.programmeLabel}
                        </dd>
                      </div>
                      <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                        <dt className="text-[#6D716C]">Country</dt>
                        <dd className="text-[#171917]">
                          {pledgeConfirmation.country}
                        </dd>
                      </div>
                      <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                        <dt className="text-[#6D716C]">Email Address</dt>
                        <dd className="break-all text-[#171917] sm:break-normal">
                          {pledgeConfirmation.email}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <a
                        href={FLUTTERWAVE_DONATION_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="interactive-btn inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#14532D] px-6 py-3 text-sm font-semibold text-[#FBF9F5] hover:bg-[#0F3F22] sm:w-auto"
                      >
                        <span>Complete Payment on Flutterwave</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setPledgeConfirmation(null)}
                        className="interactive-btn-ghost min-h-[46px] w-full rounded-sm border border-[#E2DDD3] px-5 py-2.5 text-sm font-medium text-[#171917] hover:bg-[#F3EFE8] sm:w-auto"
                      >
                        Edit or Make Another Donation
                      </button>
                    </div>

                    <p className="mt-5 text-xs leading-relaxed text-[#6D716C]">
                      Questions about your contribution? Contact us at{' '}
                      <span className="font-medium text-[#171917]">
                        {FOUNDATION_CONTACT.email}
                      </span>{' '}
                      or{' '}
                      <span className="font-mono text-[#171917]">
                        {FOUNDATION_CONTACT.phone}
                      </span>
                      .
                    </p>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <p className="text-xs font-medium tracking-wider text-[#14532D]">
                        Donation Form
                      </p>
                      <h2 className="mt-1 font-serif text-2xl font-semibold text-[#171917]">
                        Submit Your Donation Details
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#6D716C]">
                        Complete this optional form before proceeding to our
                        approved Flutterwave payment platform or remitting via
                        FCMB bank transfer.
                      </p>
                    </div>

                    {/* Currency & Amount Selection */}
                    <div className="space-y-4 border-y border-[#E2DDD3] py-5">
                      <div>
                        <p id="donate-currency-label" className="block text-xs font-semibold text-[#171917]">
                          Currency <span aria-hidden="true">*</span>
                        </p>
                        <div
                          role="radiogroup"
                          aria-labelledby="donate-currency-label"
                          className="mt-2 grid grid-cols-2 gap-1 rounded-sm border border-[#E2DDD3] bg-[#F3EFE8] p-1 sm:inline-grid sm:grid-cols-4"
                        >
                          {(Object.keys(CURRENCY_CONFIG) as CurrencyCode[]).map(
                            (code) => {
                              const isActive = currency === code;
                              return (
                                <button
                                  key={code}
                                  type="button"
                                  role="radio"
                                  aria-checked={isActive}
                                  onClick={() => handleCurrencyChange(code)}
                                  className={`relative min-h-[44px] rounded-sm px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                                    isActive
                                      ? 'text-[#14532D]'
                                      : 'text-[#4A4E4A] hover:text-[#171917]'
                                  }`}
                                >
                                  {isActive && (
                                    <motion.span
                                      layoutId="donate-currency-pill"
                                      transition={SPRING_SNAPPY}
                                      className="absolute inset-0 rounded-sm bg-[#FFFFFF] shadow-xs"
                                    />
                                  )}
                                  <span className="relative z-10">{code}</span>
                                </button>
                              );
                            }
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="donation-amount"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Donation Amount ({currency}) *
                        </label>
                        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                          {currencyMeta.presets.map((preset) => {
                            const isSelected = numericAmount === preset;
                            return (
                              <button
                                key={preset}
                                type="button"
                                onClick={() => setAmountInput(String(preset))}
                                className={`interactive-btn-ghost min-h-[42px] rounded-sm border px-3 py-2 font-mono text-sm font-medium tabular-nums ${
                                  isSelected
                                    ? 'border-[#14532D] bg-[#EDF4EF] text-[#14532D]'
                                    : 'border-[#E2DDD3] bg-[#FBF9F5] text-[#171917] hover:border-[#14532D]/50'
                                }`}
                              >
                                {currencyMeta.symbol}
                                {preset.toLocaleString()}
                              </button>
                            );
                          })}
                          <div className="relative">
                            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm text-[#6D716C]">
                              {currencyMeta.symbol}
                            </span>
                            <input
                              id="donation-amount"
                              name="amount"
                              type="text"
                              inputMode="numeric"
                              autoComplete="off"
                              required
                              // Accepts the comma-grouped form the preset buttons
                              // display ("25,000") as well as plain digits.
                              pattern="[0-9][0-9,]*"
                              data-error="donation-amount-error"
                              aria-invalid="false"
                              value={amountInput}
                              onChange={(e) => setAmountInput(e.target.value)}
                              placeholder="Amount"
                              className="h-full min-h-[48px] w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] py-2 pl-7 pr-3 font-mono text-sm text-[#171917]"
                            />
                            <p id="donation-amount-error" className="field-error">
                              <AlertCircle
                                className="mr-1 inline h-3.5 w-3.5 align-text-bottom"
                                aria-hidden="true"
                              />
                              Please enter a valid donation amount.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Programme to Support */}
                    <div>
                      <label
                        htmlFor="donate-programme"
                        className="block text-xs font-semibold text-[#171917]"
                      >
                        Programme to Support <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id="donate-programme"
                        name="programme"
                        required
                        value={programmeToSupport}
                        onChange={(e) => setProgrammeToSupport(e.target.value)}
                        className="mt-1.5 min-h-[48px] w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                      >
                        <option value="general">
                          Where Most Needed (General Humanitarian Support)
                        </option>
                        {SPONSOR_PROGRAMMES.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Donor Information Fields (Exact 10-field brief) */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="donor-fullname"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Donor&apos;s Full Name <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="donor-fullname"
                          name="donorName"
                          autoComplete="name"
                          maxLength={100}
                          data-error="donor-fullname-error"
                          aria-invalid="false"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your full name"
                          className="mt-1 w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                        />
                        <p id="donor-fullname-error" className="field-error">
                          <AlertCircle className="mr-1 inline h-3.5 w-3.5 align-text-bottom" aria-hidden="true" />
                          Please enter the donor&apos;s full name.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="donor-org"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Organisation Name (Optional)
                        </label>
                        <input
                          id="donor-org"
                          name="organisation"
                          autoComplete="organization"
                          type="text"
                          value={organisationName}
                          onChange={(e) => setOrganisationName(e.target.value)}
                          placeholder="Company, church, or foundation"
                          className="mt-1 w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="donor-email"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Email Address <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="donor-email"
                          name="email"
                          autoComplete="email"
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          data-error="donor-email-error"
                          aria-invalid="false"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1 w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                        />
                        <p id="donor-email-error" className="field-error">
                          <AlertCircle className="mr-1 inline h-3.5 w-3.5 align-text-bottom" aria-hidden="true" />
                          Please enter a valid email address.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="donor-phone"
                          className="block text-xs font-semibold text-[#171917]"
                        >
                          Phone Number <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="donor-phone"
                          name="phone"
                          autoComplete="tel"
                          data-error="donor-phone-error"
                          aria-invalid="false"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+234 ..."
                          className="mt-1 w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                        />
                        <p id="donor-phone-error" className="field-error">
                          <AlertCircle className="mr-1 inline h-3.5 w-3.5 align-text-bottom" aria-hidden="true" />
                          Please enter your phone number.
                        </p>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="donor-country"
                        className="block text-xs font-semibold text-[#171917]"
                      >
                        Country <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="donor-country"
                        name="country"
                        autoComplete="country-name"
                        data-error="donor-country-error"
                        aria-invalid="false"
                        type="text"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="e.g. Nigeria, United Kingdom, United States"
                        className="mt-1 w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                      />
                      <p id="donor-country-error" className="field-error">
                        <AlertCircle className="mr-1 inline h-3.5 w-3.5 align-text-bottom" aria-hidden="true" />
                        Please enter your country.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="donor-message"
                        className="block text-xs font-semibold text-[#171917]"
                      >
                        Message (Optional)
                      </label>
                      <textarea
                        id="donor-message"
                        name="message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Add an optional note or programme intention..."
                        className="mt-1 w-full rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#171917]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="interactive-btn inline-flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#14532D] px-5 py-3.5 text-center text-sm font-semibold leading-snug text-[#FBF9F5] hover:bg-[#0F3F22]"
                    >
                      Submit Donation ({formattedAmount} {currency})
                    </button>

                    <p className="text-xs leading-relaxed text-[#6D716C]">
                      By submitting this form, you acknowledge our{' '}
                      <Link
                        to="/donation-policy"
                        className="font-medium text-[#14532D] underline"
                      >
                        Donation, Refund &amp; AML Policy
                      </Link>{' '}
                      and{' '}
                      <Link
                        to="/privacy-policy"
                        className="font-medium text-[#14532D] underline"
                      >
                        Privacy Policy
                      </Link>
                      . Contributions are not represented as tax-deductible
                      unless legally confirmed under applicable law.
                    </p>
                  </form>
                )}
              </div>
            </div>

            {/* Right: HOW TO DONATE (FCMB Bank Transfer + Flutterwave + Corporate) */}
            <aside className="min-w-0 space-y-6 lg:col-span-5">
              {/* 1. Bank Transfer – Nigeria (FCMB) */}
              <div
                ref={bankDetailsRef}
                id="bank-transfer-details"
                className="scroll-mt-24 border border-[#E2DDD3] bg-[#FFFFFF] p-5 sm:p-7"
              >
                <p className="text-xs font-medium tracking-wider text-[#14532D]">
                  1. Bank Transfer – Nigeria
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#171917]">
                  Official Nigerian Bank Account
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#4A4E4A]">
                  You can support Koseunti Impact Foundation through our official
                  Nigerian bank account. Please use your name or organisation’s
                  name as the transfer narration where possible.
                </p>

                <div className="mt-5 border border-[#E2DDD3] bg-[#FBF9F5] p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#171917]">
                      {FOUNDATION_CONTACT.bankAccount.bankName}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          FOUNDATION_CONTACT.bankAccount.accountNumber,
                          'fcmb'
                        )
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:underline"
                    >
                      {copiedKey === 'fcmb' ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Number</span>
                        </>
                      )}
                    </button>
                  </div>

                  <dl className="mt-3 space-y-2 border-t border-[#E2DDD3] pt-3 text-xs">
                    <div>
                      <dt className="text-[#6D716C]">Bank</dt>
                      <dd className="mt-0.5 font-medium text-[#171917]">
                        {FOUNDATION_CONTACT.bankAccount.bankName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#6D716C]">Account Name</dt>
                      <dd className="mt-0.5 font-medium text-[#171917]">
                        {FOUNDATION_CONTACT.bankAccount.accountName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#6D716C]">Account Number</dt>
                      <dd className="mt-0.5 font-mono text-lg font-semibold text-[#14532D] tabular-nums">
                        {FOUNDATION_CONTACT.bankAccount.accountNumber}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* 2. Donate Online – International Donations (Flutterwave) */}
              <div className="bg-pattern-forest-weave border border-[#14532D] p-5 text-[#FBF9F5] sm:p-7">
                <p className="text-xs font-medium tracking-wider text-[#C9B38A]">
                  2. Donate Online – International Donations
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#FBF9F5]">
                  Donate Through Flutterwave
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/85 sm:text-sm">
                  We welcome donations from supporters, individuals and
                  organisations outside Nigeria. You can make an online donation
                  securely through our verified Flutterwave payment platform,
                  supporting multiple currencies and payment methods.
                </p>
                <a
                  href={FLUTTERWAVE_DONATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-btn mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#FBF9F5] px-5 py-3 text-sm font-semibold text-[#14532D] hover:bg-[#EFEAE0]"
                >
                  <span>Donate Now via Flutterwave</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              {/* 3. Corporate & Institutional + Donor Support Contact */}
              <div className="border border-[#E2DDD3] bg-[#F3EFE8] p-5 sm:p-7">
                <p className="text-xs font-medium tracking-wider text-[#14532D]">
                  3. Corporate and Institutional Donations
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#171917]">
                  Partner &amp; Institutional Support
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4A4E4A]">
                  We welcome support from corporate organisations, international
                  and local foundations, NGOs and development partners,
                  philanthropists, churches and community organisations,
                  businesses and private institutions.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#4A4E4A]">
                  Organisations interested in sponsoring a particular programme
                  or project can reach us directly at{' '}
                  <span className="break-all font-medium text-[#14532D]">
                    {FOUNDATION_CONTACT.email}
                  </span>{' '}
                  or{' '}
                  <span className="font-mono text-[#171917]">
                    {FOUNDATION_CONTACT.phone}
                  </span>
                  .
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    to="/partners-sponsors"
                    className="text-xs font-semibold text-[#14532D] underline"
                  >
                    Become a Partner
                  </Link>
                  <Link
                    to="/contact"
                    className="text-xs font-semibold text-[#171917] underline"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Why Your Donation Matters & Sponsor a Programme */}
      <section
        ref={sponsorSectionRef}
        id="sponsor-programme"
        className="bg-pattern-archival-grid border-b border-[#E2DDD3]"
      >
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Why Your Donation Matters */}
            <div className="min-w-0 lg:col-span-5">
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                Why Your Donation Matters
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
                Every Contribution, Regardless of Size, Is Valuable
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A4E4A]">
                Through your generosity, we strengthen our work across Lagos and
                Ogun States to:
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-[#E2DDD3] pt-5 text-sm leading-relaxed text-[#4A4E4A]">
                {WHY_DONATION_MATTERS.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#14532D]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sponsor a Programme */}
            <div className="min-w-0 lg:col-span-7">
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                Sponsor a Programme
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
                Support a Specific Area of Our Work
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SPONSOR_PROGRAMMES.map((item) => (
                  <div
                    key={item.id}
                    className="interactive-card flex flex-col justify-between border border-[#E2DDD3] bg-[#FFFFFF] p-5"
                  >
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#171917]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4A4E4A]">
                        {item.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setProgrammeToSupport(item.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="mt-4 self-start text-xs font-semibold text-[#14532D] hover:underline"
                    >
                      Select {item.title}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donor Accountability & Thank You For Giving */}
      <section className="bg-pattern-woven-dots">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-7">
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                Donor Accountability
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#171917]">
                Transparency, Integrity &amp; Responsible Management
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A4E4A]">
                Koseunti Impact Foundation is committed to transparency,
                integrity and responsible management of donations. We aim to:
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-[#4A4E4A] sm:grid-cols-2">
                {DONOR_ACCOUNTABILITY_POINTS.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#14532D]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-[#E2DDD3] pt-4 text-xs leading-relaxed text-[#6D716C]">
                Where a donation is made for a specific project, we will
                endeavour to use it for the agreed purpose and communicate
                relevant progress.
              </p>
            </div>

            <div className="border border-[#E2DDD3] bg-[#F3EFE8] p-6 sm:p-8 lg:col-span-5">
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                Thank You For Giving
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#171917]">
                Bringing Hope &amp; Restoring Dignity
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4A4E4A]">
                Your generosity is more than a donation. It is an opportunity to
                bring hope, restore dignity and make a positive difference in
                someone’s life. Together, we can build stronger communities and
                create a better future for those who need support.
              </p>
              <div className="mt-5 border-t border-[#E2DDD3] pt-4 text-xs text-[#4A4E4A]">
                <p className="font-semibold text-[#171917]">
                  Koseunti Impact Foundation
                </p>
                <p className="mt-0.5 text-[#14532D]">
                  {FOUNDATION_CONTACT.motto}
                </p>
                <p className="mt-2 break-all">
                  Email: {FOUNDATION_CONTACT.email}
                </p>
                <p className="mt-0.5 font-mono">
                  Phone: {FOUNDATION_CONTACT.phone}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
