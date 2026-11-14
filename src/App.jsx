import { BrowserRouter } from "react-router-dom";
import Footer from "./components/common/Footer";
import Navbar from "./components/common/Navbar";
import FloatingWhatsApp from "./components/common/FloatingWhatsApp";
import { ThemeProvider } from "./context/ThemeContext";
import useScrollTop from "./hooks/useScrollTop";
import ScrollReveal from "./components/common/ScrollReveal";
import { useLocation } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { initAnalytics, pageview } from "./utils/analytics";
import { useEffect } from "react";

const AppLayout = () => {
  useScrollTop();
  const { pathname } = useLocation();
  useEffect(() => { initAnalytics(); }, []);
  useEffect(() => { pageview(pathname); }, [pathname]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1} className="pt-16 lg:pt-[72px] min-h-[70vh] outline-none">
        <div key={pathname} className="page-in"><AppRoutes /></div>
        <ScrollReveal />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
};

const App = () => (
  <ThemeProvider>
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  </ThemeProvider>
);

export default App;
