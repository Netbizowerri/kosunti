import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import MissionVisionPage from './pages/MissionVisionPage';
import ProgrammesPage from './pages/ProgrammesPage';
import EducationSupportPage from './pages/EducationSupportPage';
import HealthcareSupportPage from './pages/HealthcareSupportPage';
import YouthWomenEmpowermentPage from './pages/YouthWomenEmpowermentPage';
import HumanitarianAssistancePage from './pages/HumanitarianAssistancePage';
import PrisonCarePage from './pages/PrisonCarePage';
import CommunityDevelopmentPage from './pages/CommunityDevelopmentPage';
import ProjectsImpactPage from './pages/ProjectsImpactPage';
import PartnersSponsorsPage from './pages/PartnersSponsorsPage';
import DonatePage from './pages/DonatePage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfUsePage from './pages/TermsOfUsePage';
import CookiePolicyPage from './pages/CookiePolicyPage';
import DonationPolicyPage from './pages/DonationPolicyPage';
import SafeguardingPolicyPage from './pages/SafeguardingPolicyPage';
import LegalGovernancePage from './pages/LegalGovernancePage';
import NotFoundPage from './pages/NotFoundPage';

/**
 * Route table and shared chrome.
 *
 * The router is deliberately not created here: `main.tsx` mounts a
 * `BrowserRouter` for the browser, while `entry-server.tsx` mounts a
 * `StaticRouter` so the same tree can be rendered to static HTML at build time.
 */
export default function App() {
  return (
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/mission-vision" element={<MissionVisionPage />} />
          <Route path="/programmes" element={<ProgrammesPage />} />
          <Route
            path="/programmes/education-support"
            element={<EducationSupportPage />}
          />
          <Route
            path="/programmes/healthcare-support"
            element={<HealthcareSupportPage />}
          />
          <Route
            path="/programmes/youth-women-empowerment"
            element={<YouthWomenEmpowermentPage />}
          />
          <Route
            path="/programmes/humanitarian-assistance"
            element={<HumanitarianAssistancePage />}
          />
          <Route path="/programmes/prison-care" element={<PrisonCarePage />} />
          <Route
            path="/programmes/community-development"
            element={<CommunityDevelopmentPage />}
          />
          <Route path="/projects-impact" element={<ProjectsImpactPage />} />
          <Route path="/partners-sponsors" element={<PartnersSponsorsPage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Legal, Regulatory & Governance Pages (Nigeria / Online) */}
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-use" element={<TermsOfUsePage />} />
          <Route path="/cookie-policy" element={<CookiePolicyPage />} />
          <Route path="/donation-policy" element={<DonationPolicyPage />} />
          <Route
            path="/safeguarding-policy"
            element={<SafeguardingPolicyPage />}
          />
          <Route path="/legal-governance" element={<LegalGovernancePage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
  );
}
