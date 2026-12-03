// Homepage V8.1 content. To swap a photo later, change only the image lines in this file.
const imgCareer = "/images/study-abroad/why-study-abroad.jpg"; // served from /public
import imgParents from "../assets/career/Why Career Counselling Matters.jpg";
import imgAbroad from "../assets/hero/StudyAbroad.jpg";
import imgPrep from "../assets/hero/testprepation.jpg";
import imgCareerBlock from "../assets/career/Career Counselling.jpg";
import flagAu from "../assets/countries/australia.jpg";
import flagNz from "../assets/countries/new-zealand.jpg";
import flagCa from "../assets/countries/canada.jpg";
import flagUk from "../assets/countries/uk.jpg";
import flagUs from "../assets/countries/united-states.jpg";
import flagDe from "../assets/countries/germany.jpg";

// ---- Switches: flip these when the real page/route goes live (one line each) ----
export const PARENT_GUIDE = {
  live: false,                       // set true once the Parent's Guide page is published
  to: "/career/counselling",         // replace with the guide's URL when live
  label: "Read the Parent’s Guide",
  fallbackLabel: "Counselling for Families",
};
export const SPOKEN_ENGLISH = {
  live: false,                       // set true once the Spoken English page exists
  to: "/preparation/spoken-english", // replace with the final URL
};

export const HERO_SLIDES = [
  {
    id: "career", tab: "Career Discovery", eyebrow: "CAREER DISCOVERY",
    title: "Not Sure What to Study or Which Career to Choose?", accent: "Choose?",
    body: "Decide your direction first. Then explore the course, the country and the next step with greater clarity.",
    cta: { label: "Explore My Options", to: "/career" },
    micro: "Free to start. No pressure to enrol.",
    img: imgCareer, pos: "22% 50%", note: true,
  },
  {
    id: "parents", tab: "For Parents", eyebrow: "FOR PARENTS",
    title: "Your Child Has Big Dreams. How Do You Know Which Path Is Right?", accent: "Which Path Is Right?",
    body: "Understand the options, costs and questions worth discussing before making an important education decision.",
    cta: { label: PARENT_GUIDE.live ? PARENT_GUIDE.label : PARENT_GUIDE.fallbackLabel, to: PARENT_GUIDE.to },
    micro: "Practical guidance for families.",
    img: imgParents, pos: "60% 40%",
  },
  {
    id: "abroad", tab: "Study Abroad", eyebrow: "STUDY ABROAD",
    title: "Thinking About Studying Abroad? Compare the Real Costs Before You Choose.", accent: "Compare the Real Costs",
    body: "Look beyond university brochures. Explore courses, eligibility, living expenses and what fits your goals.",
    cta: { label: "Explore Study Options", to: "/study-abroad" },
    micro: "Compare options before committing.",
    img: imgAbroad, pos: "50% 30%",
  },
  {
    id: "prep", tab: "Test Preparation", eyebrow: "TEST PREPARATION",
    title: "Preparing Hard for IELTS or PTE, but Not Sure What to Improve Next?", accent: "Not Sure What to Improve Next?",
    body: "Build your preparation around realistic practice, feedback and guided online learning. Try the experience before enrolling.",
    cta: { label: "Start Your 5-Day Free Trial", trial: true },
    micro: "Includes learning portal access and live classes.",
    img: imgPrep, pos: "50% 50%",
  },
];

export const JOURNEY_CARDS = [
  { id: "explore", title: "I’m Exploring Careers", text: "I’m not sure what to study yet.", to: "/career", icon: "Compass", tint: "bg-brand-peach", fg: "text-brand-orange-text", ring: "bg-orange-100" },
  { id: "course", title: "I Have a Course in Mind", text: "I want to check my options.", to: "/education", icon: "BookOpen", tint: "bg-brand-sky", fg: "text-brand-blue", ring: "bg-blue-100" },
  { id: "abroad", title: "I’m Considering Study Abroad", text: "I want to understand courses and costs.", to: "/study-abroad", icon: "Plane", tint: "bg-brand-mint", fg: "text-emerald-700", ring: "bg-emerald-100" },
  { id: "prep", title: "I Need Test Preparation", text: "I need IELTS, PTE or better spoken English.", to: "#test-preparation", icon: "GraduationCap", tint: "bg-brand-lilac", fg: "text-violet-700", ring: "bg-violet-100" },
];

export const COURSES = [
  { id: "ielts", name: "IELTS", sub: "Academic & General Training", cta: "Explore IELTS", to: "/preparation/ielts", badge: "bg-brand-sky text-brand-blue",
    text: "Practise listening, reading, writing and speaking. Get familiar with the test format and explore the preparation approach that suits you." },
  { id: "pte", name: "PTE", sub: "Academic & Core", cta: "Explore PTE", to: "/preparation/pte", badge: "bg-brand-mint text-emerald-700",
    text: "Build familiarity with computer-based tasks through exam-style practice and available feedback options." },
  { id: "spoken", name: "Spoken English", sub: "Everyday & Professional", cta: "Explore Spoken English", to: SPOKEN_ENGLISH.to, badge: "bg-brand-lilac text-violet-700",
    text: "Understand English but struggle to speak smoothly? Work on sentence formation, fluency and real conversations." },
];

// Only tools that work today are shown (Parent Checklist and Study Cost Planner join when built).
export const TOOLS = [
  { title: "Career Exploration", text: "Start understanding your interests and possible directions.", cta: "Explore", to: "/career", icon: "Compass" },
  { title: "Which Country Quiz", text: "Explore destinations that may be worth a closer look.", cta: "Take the Quiz", to: "/study-abroad/country-quiz", icon: "Globe2" },
  { title: "Which Test Should I Take?", text: "Work out which English test fits your goal.", cta: "Find Out", to: "/preparation/test-selector", icon: "ClipboardCheck" },
];

export const DESTINATIONS = [
  { name: "Australia", to: "/study-abroad/australia", img: flagAu },
  { name: "New Zealand", to: "/study-abroad/new-zealand", img: flagNz },
  { name: "Canada", to: "/study-abroad/canada", img: flagCa },
  { name: "United Kingdom", to: "/study-abroad/united-kingdom", img: flagUk },
  { name: "United States", to: "/study-abroad/united-states", img: flagUs },
  { name: "Germany", to: "/study-abroad/germany", img: flagDe },
];

export const BLOCK_IMAGES = { career: imgCareerBlock, parents: imgParents };

export const TRIAL_COURSES = ["IELTS Academic", "IELTS General Training", "PTE Academic", "PTE Core", "Spoken English", "Not sure yet"];
export const TRIAL_GOALS = ["Study", "Work", "Migration", "Communication", "Other", "Not sure yet"];
