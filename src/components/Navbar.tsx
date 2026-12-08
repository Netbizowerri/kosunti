import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { FOUNDATION_IMAGES, PROGRAMMES } from '../data/foundationData';
import { ScrollProgressBar } from './MotionPrimitives';


export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const uid = useId();

  const aboutMenuId = `${uid}-about-menu`;
  const programmesMenuId = `${uid}-programmes-menu`;
  const mobileMenuId = `${uid}-mobile-menu`;

  // Close every overlay on navigation. Native popovers handle their own
  // light-dismiss and Escape; this only resets React state after a route change.
  useEffect(() => {
    setMobileOpen(false);
    if ('popover' in HTMLElement.prototype) {
      document
        .querySelectorAll<HTMLElement>('[data-nav-popover="true"]')
        .forEach((el) => el.hidePopover());
    }
  }, [location.pathname]);

  // One delegated listener keeps trigger aria-expanded honest for native
  // light-dismiss, Escape and programmatic closes alike.
  useEffect(() => {
    document.addEventListener('toggle', syncNavTriggers, true);
    return () => document.removeEventListener('toggle', syncNavTriggers, true);
  }, []);

  const isAboutActive =
    location.pathname === '/about' || location.pathname === '/mission-vision';
  const isProgrammesActive = location.pathname.startsWith('/programmes');

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DDD3] bg-[#FBF9F5]/92 backdrop-blur-md">
      <div className="mx-auto flex min-h-[68px] max-w-[1200px] items-center justify-between gap-3 px-4 py-1.5 sm:h-[76px] sm:gap-6 sm:px-6 sm:py-0 lg:gap-8 lg:px-8">
        {/* Zone 1: Official Foundation Logo */}
        <Link
          to="/"
          aria-label="Koseunti Impact Foundation — Home"
          className="inline-flex min-w-0 shrink items-center transition-opacity duration-200 hover:opacity-90 lg:shrink-0"
        >
          <img
            src={FOUNDATION_IMAGES.logo}
            alt="Koseunti Impact Foundation"
            width={240}
            height={60}
            loading="eager"
            fetchPriority="low"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-auto w-[160px] max-w-[48vw] object-contain object-left sm:h-[60px] sm:w-[240px] sm:max-w-none"
          />
        </Link>

        {/* Zone 2: Primary navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4A4E4A]"
        >
          {/* About dropdown — native popover provides light dismiss, Esc and focus return */}
          <div className="relative">
            <button
              type="button"
              id={`${uid}-about-trigger`}
              aria-expanded="false"
              aria-controls={aboutMenuId}
              aria-haspopup="true"
              onClick={() => togglePopover(aboutMenuId, `${uid}-about-trigger`)}
              className={`interactive-link group inline-flex items-center gap-1 py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#171917] ${
                isAboutActive ? 'text-[#14532D]' : ''
              }`}
            >
              <span>About</span>
              <ChevronDown
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-aria-expanded:rotate-180"
              />
            </button>

            <ul
              id={aboutMenuId}
              data-nav-popover="true"
              popover="auto"
              aria-labelledby={`${uid}-about-trigger`}
              className="site-dropdown origin-top-left left-0 mt-2 w-64 rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] p-2 shadow-lg"
            >
              <li>
                <Link
                  to="/about"
                  className="group block rounded-sm px-3.5 py-2.5 transition-colors duration-150 hover:bg-[#F3EFE8]"
                >
                  <span className="block text-sm font-medium text-[#171917] transition-colors group-hover:text-[#14532D]">
                    About Us
                  </span>
                  <span className="mt-0.5 block text-xs text-[#6D716C]">
                    Our story, founder &amp; history since 2013
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  to="/mission-vision"
                  className="group block rounded-sm px-3.5 py-2.5 transition-colors duration-150 hover:bg-[#F3EFE8]"
                >
                  <span className="block text-sm font-medium text-[#171917] transition-colors group-hover:text-[#14532D]">
                    Our Mission and Vision
                  </span>
                  <span className="mt-0.5 block text-xs text-[#6D716C]">
                    Core values, purpose &amp; beneficiaries
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Programmes dropdown */}
          <div className="relative">
            <button
              type="button"
              id={`${uid}-programmes-trigger`}
              aria-expanded="false"
              aria-controls={programmesMenuId}
              aria-haspopup="true"
              onClick={() =>
                togglePopover(programmesMenuId, `${uid}-programmes-trigger`)
              }
              className={`interactive-link group inline-flex items-center gap-1 py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#171917] ${
                isProgrammesActive ? 'text-[#14532D]' : ''
              }`}
            >
              <span>Programmes</span>
              <ChevronDown
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-aria-expanded:rotate-180"
              />
            </button>

            <div
              id={programmesMenuId}
              data-nav-popover="true"
              popover="auto"
              aria-labelledby={`${uid}-programmes-trigger`}
              className="site-dropdown origin-top absolute left-1/2 mt-2 w-[480px] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] p-3 shadow-lg"
            >
              <div className="mb-2 flex items-center justify-between border-b border-[#E2DDD3] px-2.5 pb-2">
                <span className="text-xs font-medium text-[#6D716C]">
                  Our Humanitarian Programmes
                </span>
                <Link
                  to="/programmes"
                  className="text-xs font-semibold text-[#14532D] hover:underline"
                >
                  View all programmes
                </Link>
              </div>
              <ul className="grid grid-cols-2 gap-1">
                {PROGRAMMES.map((programme) => (
                  <li key={programme.id}>
                    <Link
                      to={programme.slug}
                      className="group block rounded-sm px-2.5 py-2 transition-colors duration-150 hover:bg-[#F3EFE8]"
                    >
                      <span className="block text-sm font-medium text-[#171917] transition-colors group-hover:text-[#14532D]">
                        {programme.title}
                      </span>
                      <span className="mt-0.5 block line-clamp-1 text-xs text-[#6D716C]">
                        {programme.subtitle}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <NavLink
            to="/projects-impact"
            className={({ isActive }) =>
              `interactive-link py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#171917] ${
                isActive ? 'text-[#14532D]' : ''
              }`
            }
          >
            Impact
          </NavLink>

          <NavLink
            to="/partners-sponsors"
            className={({ isActive }) =>
              `interactive-link py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#171917] ${
                isActive ? 'text-[#14532D]' : ''
              }`
            }
          >
            Partners
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `interactive-link py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#171917] ${
                isActive ? 'text-[#14532D]' : ''
              }`
            }
          >
            Contact
          </NavLink>
        </nav>

        {/* Zone 3: Primary action + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-3">
          <Link
            to="/donate"
            className="interactive-btn inline-flex min-h-[40px] items-center justify-center rounded-sm bg-[#14532D] px-3.5 py-2 text-xs font-medium text-[#FBF9F5] hover:bg-[#0F3F22] whitespace-nowrap shrink-0 sm:min-h-[44px] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Donate
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls={mobileMenuId}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="interactive-btn-ghost inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#E2DDD3] text-[#171917] hover:bg-[#F3EFE8] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <ScrollProgressBar />

      {/* Mobile navigation drawer — modal dialog gives inert page, focus
          containment, Esc dismissal and focus return for free. */}
      <MobileDrawer
        open={mobileOpen}
        menuId={mobileMenuId}
        onClose={() => setMobileOpen(false)}
      />
    </header>
  );
}

/** Feature-detect popover support once; degrade to a plain disclosure otherwise. */
const supportsPopover = (): boolean => 'popover' in HTMLElement.prototype;

/** Keep every nav trigger's aria-expanded in sync with its popover's state. */
function syncNavTriggers(): void {
  document
    .querySelectorAll<HTMLElement>('[data-nav-popover="true"]')
    .forEach((menu) => {
      const triggerId = menu.getAttribute('aria-labelledby');
      if (!triggerId) return;
      const trigger = document.getElementById(triggerId);
      if (trigger instanceof HTMLButtonElement) {
        trigger.setAttribute(
          'aria-expanded',
          String(menu.matches(':popover-open')),
        );
      }
    });
}

function togglePopover(menuId: string, triggerId: string): void {
  const menu = document.getElementById(menuId);
  const trigger = document.getElementById(triggerId);
  if (!(menu instanceof HTMLElement) || !(trigger instanceof HTMLButtonElement)) return;

  if (!supportsPopover()) {
    // Manual fallback: keep aria-expanded honest without the Popover API.
    const willOpen = !trigger.dataset.open;
    trigger.dataset.open = willOpen ? 'true' : '';
    trigger.setAttribute('aria-expanded', String(willOpen));
    menu.hidden = !willOpen;
    return;
  }

  // `togglePopover` is idempotent-safe: calling `showPopover` on an already
  // open popover throws, so branch on the current state instead.
  if (menu.matches(':popover-open')) {
    menu.hidePopover();
  } else {
    menu.showPopover({ source: trigger });
  }
}

function MobileDrawer({
  open,
  menuId,
  onClose,
}: {
  open: boolean;
  menuId: string;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const wasOpenRef = useRef(false);

  // A native modal <dialog> supplies the focus trap, inert background, Escape
  // dismissal and focus return that a hand-rolled panel would have to rebuild.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !wasOpenRef.current) {
      wasOpenRef.current = true;
      if (!dialog.open) dialog.showModal();
    } else if (!open && wasOpenRef.current) {
      wasOpenRef.current = false;
      if (dialog.open) dialog.close();
    }
  }, [open]);

  const groups = [
    {
      label: 'Foundation',
      items: [
        { to: '/', label: 'Home' },
        { to: '/about', label: 'About Us' },
        { to: '/mission-vision', label: 'Our Mission and Vision' },
      ],
    },
    {
      label: 'Programmes',
      items: [
        { to: '/programmes', label: 'All Programmes Overview' },
        ...PROGRAMMES.map((item) => ({ to: item.slug, label: item.title })),
      ],
    },
    {
      label: 'Engagement',
      items: [
        { to: '/projects-impact', label: 'Projects and Impact' },
        { to: '/partners-sponsors', label: 'Partners and Sponsors' },
        { to: '/donate', label: 'Donate' },
        { to: '/contact', label: 'Contact Us' },
      ],
    },
  ];

  return (
    <dialog
      ref={dialogRef}
      id={menuId}
      aria-label="Site navigation"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // Clicks on the backdrop (the dialog element itself) dismiss.
        if (event.target === dialogRef.current) onClose();
      }}
      className="m-0 max-h-none w-full max-w-none border-0 bg-transparent p-0 text-[#171917] backdrop:bg-[#171917]/40 lg:hidden"
    >
      <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#E2DDD3] bg-[#FBF9F5] px-4 py-6 sm:px-6">
        <div className="mb-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="interactive-btn-ghost inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#E2DDD3] text-[#171917] hover:bg-[#F3EFE8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="space-y-6">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="mb-2 text-xs font-medium text-[#6D716C]">{group.label}</p>
              <ul className="flex flex-col border-t border-[#E2DDD3]">
                {group.items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className="flex min-h-[44px] items-center border-b border-[#E2DDD3] py-2.5 text-sm text-[#171917] transition-colors active:bg-[#F3EFE8]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </dialog>
  );
}