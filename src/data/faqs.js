export const FAQ_GROUPS = [
  { id: "start", title: "Getting started", items: [
    { q: "Is the first consultation really free?", a: "Yes. The first 1:1 session is free, online or in person, for students and parents. We use it to understand your goals and tell you honestly what options make sense." },
    { q: "I don't know what I want to study. Where do I begin?", a: "Start with our free career assessment. It takes about 5 to 10 minutes and suggests career areas, courses and study destinations based on your interests, strengths and goals." },
    { q: "Do you push students to go abroad?", a: "No. Studying in India can be the better choice for many students, and we will say so. Our aim is clarity before commitment." },
  ]},
  { id: "career", title: "Career assessment", items: [
    { q: "How accurate is the career assessment?", a: "It is a structured starting point based on your interests, strengths, personality and goals. It is not a verdict. A counsellor can help you refine the results." },
    { q: "Do I have to pay for the report?", a: "No. The assessment and report are free." },
    { q: "What happens to my answers?", a: "We store your details to send you the report and help our counsellors guide you. See our Privacy Policy for how we handle data." },
  ]},
  { id: "abroad", title: "Study abroad", items: [
    { q: "Which countries do you cover?", a: "We currently have detailed guidance for Australia and New Zealand. Canada, the USA, the UK and Germany are coming soon, and our counsellors can discuss them with you today." },
    { q: "Can you guarantee admission or a visa?", a: "No, and be careful with anyone who does. Admissions and visas are decided by universities and immigration authorities. We help you prepare the strongest honest application." },
    { q: "How much money do I need to show for Australia or New Zealand?", a: "As a guide, Australia's living-cost benchmark is about AUD 29,710 per year and New Zealand's is about NZD 20,000, plus tuition and travel. Always confirm current amounts with the official immigration sites." },
    { q: "Can I work while studying?", a: "Yes, with limits. Australia generally allows up to 48 hours per fortnight in term and New Zealand allows up to 25 hours per week. Do not depend on work income to pay tuition." },
  ]},
  { id: "prep", title: "Test preparation", items: [
    { q: "Which English test should I take?", a: "It depends on your destination, university and strengths. Try our test selector, and always confirm what your university or visa category accepts." },
    { q: "How long should I prepare?", a: "It varies with your starting level. Many students prepare for several weeks. A mini mock test and a counsellor chat can help you plan." },
    { q: "Are classes live?", a: "Our courses include live classes and practice with feedback. Batch dates and fees are shared by our team when you enquire." },
  ]},
  { id: "pay", title: "Payments and refunds", items: [
    { q: "How do I pay?", a: "Payments are made through our secure payment gateway, Razorpay, or other approved methods shared by Immigrace. We do not store your card or banking details." },
    { q: "What is your refund policy?", a: "Refunds may be requested within 48 hours of payment if you have not attended more than one class or session and have not received full course access. Approved refunds take 7 to 10 working days. See the full Refund Policy for details." },
  ]},
];
export const ALL_FAQS = FAQ_GROUPS.flatMap((g) => g.items);
