// Single source of truth for contact details, navigation and links.
export const SITE = {
  name: "Immigrace",
  tagline: "Career. Education. Global Opportunities.",
  phone: "+91 81304 64466",
  phoneHref: "tel:+918130464466",
  whatsapp: "918130464466",
  email: "info@immigrace.co.in",
  url: "https://immigraceducation.com",
};

export const waLink = (text = "Hi Immigrace, I'd like to book a free consultation.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { label: "Start Here", to: "/career" },
  {
    label: "Study Abroad",
    to: "/study-abroad",
    children: [
      { label: "Study in Australia", to: "/study-abroad/australia", desc: "Universities, costs, PR pathways" },
      { label: "Study in New Zealand", to: "/study-abroad/new-zealand", desc: "Quality education, welcoming culture" },
      { label: "Eligibility Checker", to: "/study-abroad/eligibility", desc: "Find out if your profile is realistic" },
      { label: "Which Country Quiz", to: "/study-abroad/country-quiz", desc: "Get a personalised country ranking" },
      { label: "All Countries", to: "/study-abroad", desc: "Canada, USA, UK, Germany coming soon" },
    ],
  },
  {
    label: "Prepare",
    to: "/preparation",
    children: [
      { label: "Which Test Should I Take?", to: "/preparation/test-selector", desc: "8 questions, one clear answer" },
      { label: "IELTS", to: "/preparation/ielts", desc: "Live classes, practice tests" },
      { label: "PTE", to: "/preparation/pte", desc: "Templates, mock tests" },
      { label: "TOEFL", to: "/preparation/toefl", desc: "Skills training, guidance" },
      { label: "French & German", to: "/preparation/languages", desc: "Language courses" },
      { label: "Free Mini Mock Test", to: "/preparation/mock-test", desc: "10 questions, instant result" },
    ],
  },
  {
    label: "Resources",
    to: "/resources",
    children: [
      { label: "Blog", to: "/blog", desc: "Career, study abroad and test tips" },
      { label: "FAQs", to: "/resources/faqs", desc: "Answers to common questions" },
      { label: "Student Stories", to: "/success-stories", desc: "Real students, real clarity" },
    ],
  },
  { label: "About", to: "/about" },
];

export const FOOTER_LINKS = {
  Discover: [
    { label: "Career Assessment", to: "/career" },
    { label: "Course Finder", to: "/education" },
    { label: "Eligibility Checker", to: "/study-abroad/eligibility" },
    { label: "Which Country Quiz", to: "/study-abroad/country-quiz" },
  ],
  "Study Abroad": [
    { label: "Australia", to: "/study-abroad/australia" },
    { label: "New Zealand", to: "/study-abroad/new-zealand" },
    { label: "Canada", to: "/study-abroad/canada" },
    { label: "UK, USA & Germany", to: "/study-abroad" },
  ],
  Prepare: [
    { label: "IELTS", to: "/preparation/ielts" },
    { label: "PTE", to: "/preparation/pte" },
    { label: "TOEFL", to: "/preparation/toefl" },
    { label: "French & German", to: "/preparation/languages" },
    { label: "Free Mini Mock Test", to: "/preparation/mock-test" },
  ],
  Company: [
    { label: "About Us", to: "/about" },
    { label: "Blog", to: "/blog" },
    { label: "Student Stories", to: "/success-stories" },
    { label: "Contact", to: "/contact" },
  ],
};
