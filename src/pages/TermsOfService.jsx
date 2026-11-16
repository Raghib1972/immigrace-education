import LegalPage from "../components/common/LegalPage";

const TermsOfService = () => (
  <LegalPage title="Terms & Conditions" updated="January 16, 2026" bg="/images/terms/terms-bg.jpg"
    intro="By enrolling in our services or using our website, you agree to the following terms and conditions."
    sections={[
      { heading: "Nature of services", intro: "Immigrace Education provides professional services including:", items: ["IELTS, PTE, SAT, GMAT, GRE, Duolingo, CELPIP preparation", "German & French language training", "Spoken English training", "Career counselling", "Study abroad guidance"], note: "Important: We do not guarantee visa approval, admission, or exam scores. Results depend on individual effort and eligibility." },
      { heading: "Payments", intro: "All payments must be made through the official payment gateway (Razorpay) or approved methods shared by Immigrace Education." },
      { heading: "Intellectual property", intro: "All study materials, videos, notes, and content shared during the course are the intellectual property of Immigrace Education and must not be copied, shared, or distributed." },
      { heading: "Student responsibility", intro: "Students are responsible for:", items: ["Attending sessions regularly", "Completing assignments and practice work", "Providing accurate information for counselling"] },
      { heading: "Limitation of liability", intro: "Immigrace Education is not liable for:", items: ["Visa rejections", "University admission decisions", "Exam results"], note: "These depend on external authorities and student performance." },
    ]} />
);
export default TermsOfService;
