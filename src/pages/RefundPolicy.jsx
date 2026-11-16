import LegalPage from "../components/common/LegalPage";

const RefundPolicy = () => (
  <LegalPage title="Refund Policy" updated="January 16, 2026" bg="/images/Refund%20Policy/refund-bg.jpg"
    intro="At Immigrace Education, we maintain a transparent and fair refund policy."
    sections={[
      { heading: "Eligibility for refund", items: ["The request is made within 48 hours of payment", "The student has not attended more than one class/session", "Study material or course access has not been fully provided"] },
      { heading: "Non-refundable situations", items: ["Classes attended beyond first session", "Study material shared", "Personal reasons", "Visa / admission rejection", "Low exam score"] },
      { heading: "Processing of refunds", intro: "Refunds are processed within 7–10 working days via original payment method." },
    ]} />
);
export default RefundPolicy;
