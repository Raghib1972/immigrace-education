import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import Home from "../pages/Home";
const About = lazy(() => import("../pages/About"));
const Contact = lazy(() => import("../pages/Contact"));
const Blog = lazy(() => import("../pages/Blog"));
const SuccessStories = lazy(() => import("../pages/SuccessStories"));
const PrivacyPolicy = lazy(() => import("../pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("../pages/TermsOfService"));
const RefundPolicy = lazy(() => import("../pages/RefundPolicy"));
const NotFound = lazy(() => import("../pages/NotFound"));
const Career = lazy(() => import("../pages/Career"));
const CareerReport = lazy(() => import("../pages/CareerReport"));
const CareerArea = lazy(() => import("../pages/CareerArea"));
const CareerCounselling = lazy(() => import("../pages/CareerCounselling"));
const CourseFinder = lazy(() => import("../pages/CourseFinder"));
const StudyAbroad = lazy(() => import("../pages/StudyAbroad"));
const CountryDetail = lazy(() => import("../pages/CountryDetail"));
const EligibilityChecker = lazy(() => import("../pages/EligibilityChecker"));
const CountryQuiz = lazy(() => import("../pages/CountryQuiz"));
const Preparation = lazy(() => import("../pages/Preparation"));
const TestPrepDetail = lazy(() => import("../pages/TestPrepDetail"));
const TestSelector = lazy(() => import("../pages/TestSelector"));
const Languages = lazy(() => import("../pages/Languages"));
const MockTest = lazy(() => import("../pages/MockTest"));
const BlogPost = lazy(() => import("../pages/BlogPost"));
const FAQs = lazy(() => import("../pages/FAQs"));
const FreeTrial = lazy(() => import("../pages/FreeTrial"));
const Admissions = lazy(() => import("../pages/Admissions"));
const Scholarships = lazy(() => import("../pages/Scholarships"));
const EducationLoans = lazy(() => import("../pages/EducationLoans"));
const FreeCounselling = lazy(() => import("../pages/FreeCounselling"));
const TestPreparation = lazy(() => import("../pages/TestPreparation"));
const Ielts = lazy(() => import("../pages/Ielts"));
const Pte = lazy(() => import("../pages/Pte"));
const SpokenEnglish = lazy(() => import("../pages/SpokenEnglish"));

const Fallback = () => (
  <div className="grid place-items-center min-h-screen" role="status" aria-label="Loading"><span className="w-9 h-9 rounded-full border-4 border-brand-sky border-t-brand-blue animate-spin" /></div>
);

const AppRoutes = () => (
  <Suspense fallback={<Fallback />}>
  <Routes>
    <Route path="/" element={<Home />} />

    {/* Pathway 1 - Career */}
    <Route path="/career" element={<Career />} />
    <Route path="/career/report" element={<CareerReport />} />
    <Route path="/career/counselling" element={<CareerCounselling />} />
    <Route path="/career/areas/:slug" element={<CareerArea />} />
    <Route path="/career-counselling" element={<Navigate to="/career/counselling" replace />} />
    <Route path="/career-discovery" element={<Career />} />
    <Route path="/free-study-abroad-counselling" element={<FreeCounselling />} />

    {/* Pathway 2 - Education */}
    <Route path="/education" element={<Navigate to="/career#course-finder" replace />} />

    {/* Pathway 3 - Study abroad */}
    <Route path="/study-abroad" element={<StudyAbroad />} />
    <Route path="/study-abroad/eligibility" element={<EligibilityChecker />} />
    <Route path="/study-abroad/country-quiz" element={<CountryQuiz />} />
    <Route path="/study-abroad/:slug" element={<CountryDetail />} />

    {/* Pathway 4 - Preparation */}
    <Route path="/preparation" element={<Preparation />} />
    <Route path="/preparation/test-selector" element={<TestSelector />} />
    <Route path="/preparation/languages" element={<Languages />} />
    <Route path="/preparation/mock-test" element={<MockTest />} />
    <Route path="/preparation/:test" element={<TestPrepDetail />} />
    <Route path="/test-preparation" element={<TestPreparation />} />
    <Route path="/test-preparation/ielts" element={<Ielts />} />
    <Route path="/test-preparation/pte" element={<Pte />} />
    <Route path="/test-preparation/spoken-english" element={<SpokenEnglish />} />
    <Route path="/test-preparation/:test" element={<TestPrepDetail />} />
    <Route path="/spoken-english" element={<Navigate to="/test-preparation/spoken-english" replace />} />
    <Route path="/preparation/ielts" element={<Navigate to="/test-preparation/ielts" replace />} />
    <Route path="/preparation/pte" element={<Navigate to="/test-preparation/pte" replace />} />
    <Route path="/free-trial" element={<FreeTrial />} />
    <Route path="/study-abroad/usa" element={<Navigate to="/study-abroad/united-states" replace />} />
    <Route path="/study-abroad/uk" element={<Navigate to="/study-abroad/united-kingdom" replace />} />
    <Route path="/admissions/application-guidance" element={<Admissions />} />
    <Route path="/admissions" element={<Navigate to="/admissions/application-guidance" replace />} />
    <Route path="/scholarships" element={<Scholarships />} />
    <Route path="/education-loans" element={<EducationLoans />} />

    {/* Resources */}
    <Route path="/resources" element={<Navigate to="/blog" replace />} />
    <Route path="/resources/faqs" element={<FAQs />} />
    <Route path="/blog" element={<Blog />} />
    <Route path="/blog/:slug" element={<BlogPost />} />
    <Route path="/success-stories" element={<SuccessStories />} />

    {/* Company */}
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/privacy" element={<PrivacyPolicy />} />
    <Route path="/terms" element={<TermsOfService />} />
    <Route path="/refund" element={<RefundPolicy />} />

    {/* Retired pages */}
    <Route path="/services" element={<Navigate to="/" replace />} />
    <Route path="/schools" element={<Navigate to="/" replace />} />

    <Route path="*" element={<NotFound />} />
  </Routes>
  </Suspense>
);
export default AppRoutes;
