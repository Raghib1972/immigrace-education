import LegalPage from "../components/common/LegalPage";

const PrivacyPolicy = () => (
  <LegalPage title="Privacy Policy" updated="January 16, 2026" bg="/images/privacy/privacy-bg.jpg"
    intro="At Immigrace Education, accessible from https://immigraceducation.com, one of our main priorities is the privacy of our visitors and students. This Privacy Policy document contains types of information that is collected and recorded by Immigrace Education and how we use it."
    sections={[
      { heading: "Information we collect", intro: "We may collect personal information including but not limited to:", items: ["Name", "Phone number", "Email address", "Academic details", "Payment details", "Communication records"] },
      { heading: "How we use your information", intro: "We use the information we collect in the following ways:", items: ["To provide training for IELTS, PTE, SAT, GMAT, GRE, Duolingo, CELPIP", "To provide German & French language training", "To provide Spoken English training", "To provide career counselling and study abroad guidance", "To process payments securely through Razorpay", "To communicate updates, schedules, and academic information", "To improve our services and user experience"] },
      { heading: "Forms, assessments and quizzes", intro: "When you submit a contact or booking form, the career assessment, or a quiz result form, we record your details and answers so our counsellors can contact you and tailor their guidance. This information is stored in our business records using third-party tools (such as Google services) and is used only for the purposes described in this policy." },
 { heading: "Payment security", intro: "All payments are processed securely through Razorpay. We do not store your card, UPI, or banking details on our servers." },
      { heading: "Data protection", intro: "We take appropriate security measures to protect your personal information from unauthorized access, alteration, or disclosure." },
      { heading: "Sharing of information", intro: "We do not sell, trade, or rent users' personal identification information to others." },
      { heading: "Consent", intro: "By using our website, you hereby consent to our Privacy Policy." },
    ]} />
);
export default PrivacyPolicy;
