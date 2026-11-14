import Seo from "../components/common/Seo";
import Hero from "../components/home/Hero";
import Pathways from "../components/home/Pathways";
import Journey from "../components/home/Journey";
import GlobalOpportunities from "../components/home/GlobalOpportunities";
import TestPrepStrip from "../components/home/TestPrepStrip";
import TrustStrip from "../components/home/TrustStrip";
import Testimonials from "../components/home/Testimonials";
import FinalCTA from "../components/home/FinalCTA";

const Home = () => (
  <>
    <Seo description="Discover the career, education and global opportunities that fit you. Career assessment, study abroad guidance and IELTS, PTE, TOEFL preparation." />
    <Hero />
    <Pathways />
    <Journey />
    <GlobalOpportunities />
    <TestPrepStrip />
    <TrustStrip />
    <Testimonials />
    <FinalCTA />
  </>
);
export default Home;
