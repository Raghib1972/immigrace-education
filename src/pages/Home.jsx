import Seo from "../components/common/Seo";
import Hero from "../components/home/Hero";
import Pathways from "../components/home/Pathways";
import TestPrepStrip from "../components/home/TestPrepStrip";
import ToolsStrip from "../components/home/ToolsStrip";
import CareerSection from "../components/home/CareerSection";
import ParentsSection from "../components/home/ParentsSection";
import StudyDestinations from "../components/home/StudyDestinations";
import FounderBlock from "../components/home/FounderBlock";
import FinalCTA from "../components/home/FinalCTA";

// Order follows Homepage V8.1: hero, journey cards, test prep + trial, tools, career, parents, study abroad, founder, final CTA.
const Home = () => (
  <>
    <Seo description="Understand your education and career options before you choose a course, country or provider. Career discovery, study abroad guidance and IELTS, PTE and Spoken English preparation with a 5-day free trial." />
    <Hero />
    <Pathways />
    <TestPrepStrip />
    <ToolsStrip />
    <CareerSection />
    <ParentsSection />
    <StudyDestinations />
    <FounderBlock />
    <FinalCTA />
  </>
);
export default Home;
