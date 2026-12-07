import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { FOUNDATION_IMAGES, PROGRAMMES } from '../data/foundationData';
import { EASE_OUT_QUINT, ScrollProgressBar } from './MotionPrimitives';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'about' | 'programmes' | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isAboutActive =
    location.pathname === '/about' || location.pathname === '/mission-vision';
  const isProgrammesActive = location.pathname.startsWith('/programmes');

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-[#E2DDD3] bg-[#FBF9F5]/92 backdrop-blur-md"
    >
      <div className="mx-auto flex min-h-[68px] max-w-[1200px] items-center justify-between gap-3 px-4 py-1.5 sm:h-[76px] sm:gap-6 sm:px-6 sm:py-0 lg:gap-8 lg:px-8">
        {/* Zone 1: Official Foundation Logo (40% of 600x150 = 240x60) */}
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
            className="h-auto w-[160px] max-w-[48vw] object-contain object-left sm:h-[60px] sm:w-[240px] sm:max-w-none"
          />
        </Link>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4A4E4A]"
        >
          {/* About Dropdown Trigger */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'about'}
              onClick={() =>
                setOpenDropdown(openDropdown === 'about' ? null : 'about')
              }
              className={`interactive-link inline-flex items-center gap-1 py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#171917] ${
                isAboutActive ? 'text-[#14532D]' : ''
              }`}
            >
              <span>About</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  openDropdown === 'about' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'about' && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_QUINT }}
                  className="origin-top-left absolute left-0 top-full mt-2 w-64 rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] p-2 shadow-lg"
                >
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Programmes Dropdown Trigger */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'programmes'}
              onClick={() =>
                setOpenDropdown(openDropdown === 'programmes' ? null : 'programmes')
              }
              className={`interactive-link inline-flex items-center gap-1 py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#171917] ${
                isProgrammesActive ? 'text-[#14532D]' : ''
              }`}
            >
              <span>Programmes</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  openDropdown === 'programmes' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'programmes' && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_QUINT }}
                  className="origin-top absolute left-1/2 top-full mt-2 w-[480px] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] p-3 shadow-lg"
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
                  <div className="grid grid-cols-2 gap-1">
                    {PROGRAMMES.map((programme) => (
                      <Link
                        key={programme.id}
                        to={programme.slug}
                        className="group rounded-sm px-2.5 py-2 transition-colors duration-150 hover:bg-[#F3EFE8]"
                      >
                        <span className="block text-sm font-medium text-[#171917] transition-colors group-hover:text-[#14532D]">
                          {programme.title}
                        </span>
                        <span className="mt-0.5 block line-clamp-1 text-xs text-[#6D716C]">
                          {programme.subtitle}
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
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

        {/* Zone 3: Single Primary Action (+ Mobile Menu Button on small screens) */}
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
            onClick={() => setMobileOpen(!mobileOpen)}
            className="interactive-btn-ghost inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#E2DDD3] text-[#171917] hover:bg-[#F3EFE8] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle GPU-Composited Reading Progress Hairline */}
      <ScrollProgressBar />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_OUT_QUINT }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#E2DDD3] bg-[#FBF9F5] px-4 py-6 sm:px-6 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="space-y-6">
              <div>
                <p className="mb-2 text-xs font-medium text-[#6D716C]">Foundation</p>
                <div className="flex flex-col border-t border-[#E2DDD3]">
                  <Link
                    to="/"
                    className="flex min-h-[44px] items-center border-b border-[#E2DDD3] py-2.5 text-sm font-medium text-[#171917] transition-colors active:bg-[#F3EFE8]"
                  >
                    Home
                  </Link>
                  <Link
                    to="/about"
                    className="flex min-h-[44px] items-center border-b border-[#E2DDD3] py-2.5 text-sm font-medium text-[#171917] transition-colors active:bg-[#F3EFE8]"
                  >
                    About Us
                  </Link>
                  <Link
                    to="/mission-vision"
                    className="flex min-h-[44px] items-center border-b border-[#E2DDD3] py-2.5 text-sm font-medium text-[#171917] transition-colors active:bg-[#F3EFE8]"
                  >
                    Our Mission and Vision
                  </Link>
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-medium text-[#6D716C]">Programmes</p>
                <div className="flex flex-col border-t border-[#E2DDD3]">
                  <Link
                    to="/programmes"
                    className="flex min-h-[44px] items-center border-b border-[#E2DDD3] py-2.5 text-sm font-medium text-[#14532D] transition-colors active:bg-[#F3EFE8]"
                  >
                    All Programmes Overview
                  </Link>
                  {PROGRAMMES.map((item) => (
                    <Link
                      key={item.id}
                      to={item.slug}
                      className="flex min-h-[44px] items-center border-b border-[#E2DDD3] py-2.5 text-sm text-[#171917] transition-colors active:bg-[#F3EFE8]"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-medium text-[#6D716C]">Engagement</p>
                <div className="flex flex-col border-t border-[#E2DDD3]">
                  <Link
                    to="/projects-impact"
                    className="flex min-h-[44px] items-center border-b border-[#E2DDD3] py-2.5 text-sm font-medium text-[#171917] transition-colors active:bg-[#F3EFE8]"
                  >
                    Projects and Impact
                  </Link>
                  <Link
                    to="/partners-sponsors"
                    className="flex min-h-[44px] items-center border-b border-[#E2DDD3] py-2.5 text-sm font-medium text-[#171917] transition-colors active:bg-[#F3EFE8]"
                  >
                    Partners and Sponsors
                  </Link>
                  <Link
                    to="/donate"
                    className="flex min-h-[44px] items-center border-b border-[#E2DDD3] py-2.5 text-sm font-medium text-[#14532D] transition-colors active:bg-[#F3EFE8]"
                  >
                    Donate
                  </Link>
                  <Link
                    to="/contact"
                    className="flex min-h-[44px] items-center border-b border-[#E2DDD3] py-2.5 text-sm font-medium text-[#171917] transition-colors active:bg-[#F3EFE8]"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
