import Seo from "../components/common/Seo";
import Btn from "../components/common/Button";

const NotFound = () => (
  <section className="hero-wash">
    <Seo title="Page not found" noindex />
    <div className="wrap py-20 sm:py-28 text-center max-w-xl">
      <p className="text-5xl font-black text-brand-blue">404</p>
      <h1 className="mt-3 t-h2 font-extrabold text-brand-navy">We couldn't find that page</h1>
      <p className="mt-3 text-brand-muted">It may have moved or the link may be wrong. Let's get you back on track.</p>
      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
        <Btn to="/" variant="navy" arrow>Go to Home</Btn>
        <Btn to="/career" variant="outline">Discover My Path</Btn>
      </div>
    </div>
  </section>
);
export default NotFound;
