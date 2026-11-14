// Career Discovery content. Edit text here; no component changes needed.
// NOTE: no salary figures are included on purpose. Add verified data before publishing any.

export const STEPS = ["Interests", "Strengths", "Personality", "Goals", "Get Results"];

export const AREAS = {
  tech: {
    slug: "technology-it", name: "Technology & IT", icon: "Laptop", tint: "from-sky-500 to-brand-navy",
    summary: "Build software, work with data and keep digital systems secure.",
    sub: ["Software Development", "Data Science", "Cybersecurity", "AI & Machine Learning"],
    skills: ["Logical thinking", "Problem solving", "Curiosity about technology"],
    careers: [
      { title: "Software Developer", education: "B.Tech / BE in CS or IT, BCA, BSc Computer Science", demand: "Very high", global: "Software roles feature on skilled-occupation lists in several study destinations.", courses: ["Computer Science", "Software Engineering"] },
      { title: "Data Scientist", education: "Degree in CS, Maths or Statistics, often followed by a Master's", demand: "Very high", global: "Data skills are valued across industries worldwide.", courses: ["Data Science", "Statistics", "Analytics"] },
      { title: "Cybersecurity Analyst", education: "Degree in CS/IT plus security certifications", demand: "High", global: "Organisations everywhere are hiring security talent.", courses: ["Cybersecurity", "Information Technology"] },
      { title: "AI / ML Engineer", education: "Degree in CS or related, Master's preferred", demand: "Very high", global: "Fast-growing field with strong research and industry pathways.", courses: ["Artificial Intelligence", "Machine Learning"] },
      { title: "Cloud Engineer", education: "Degree in CS/IT plus cloud certifications", demand: "High", global: "Cloud skills transfer easily between countries.", courses: ["Cloud Computing", "Information Systems"] },
    ],
  },
  health: {
    slug: "healthcare-life-sciences", name: "Healthcare & Life Sciences", icon: "Stethoscope", tint: "from-teal-500 to-brand-navy",
    summary: "Care for people, understand the body and advance medical science.",
    sub: ["Medicine", "Nursing", "Public Health", "Biotechnology"],
    skills: ["Empathy", "Attention to detail", "Interest in biology"],
    careers: [
      { title: "Nurse", education: "BSc Nursing; registration requirements differ by country", demand: "Very high", global: "Nursing is in demand in many countries; each has its own registration process.", courses: ["Nursing"] },
      { title: "Doctor / Physician", education: "MBBS or equivalent, then specialisation", demand: "High", global: "Overseas practice needs country-specific licensing exams.", courses: ["Medicine"] },
      { title: "Public Health Specialist", education: "Bachelor's in health sciences, Master of Public Health", demand: "High", global: "Public health roles exist in government, NGOs and research.", courses: ["Public Health", "Epidemiology"] },
      { title: "Biotechnologist", education: "BSc/B.Tech in Biotechnology, Master's for research roles", demand: "Growing", global: "Strong research and industry pathways.", courses: ["Biotechnology", "Biomedical Science"] },
      { title: "Physiotherapist", education: "Bachelor's in Physiotherapy; local registration needed abroad", demand: "High", global: "Demand is steady with ageing populations.", courses: ["Physiotherapy"] },
    ],
  },
  business: {
    slug: "business-management", name: "Business & Management", icon: "Briefcase", tint: "from-indigo-500 to-brand-navy",
    summary: "Lead teams, understand markets and build or grow organisations.",
    sub: ["Business Analytics", "Marketing", "Finance", "International Business"],
    skills: ["Communication", "Leadership", "Planning and organising"],
    careers: [
      { title: "Business Analyst", education: "Bachelor's in business, commerce, IT or engineering", demand: "High", global: "Analyst roles are common across industries.", courses: ["Business Analytics", "Information Systems"] },
      { title: "Marketing Manager", education: "Bachelor's or Master's in marketing or business", demand: "High", global: "Digital marketing skills travel well across markets.", courses: ["Marketing", "Digital Marketing"] },
      { title: "Financial Analyst", education: "Bachelor's in finance, economics or commerce; CFA/CPA optional", demand: "High", global: "Finance careers span banking, consulting and corporates.", courses: ["Finance", "Accounting"] },
      { title: "Entrepreneur / Founder", education: "Any degree; business or innovation programmes help", demand: "Varies", global: "Startup ecosystems exist in many cities worldwide.", courses: ["Entrepreneurship", "Innovation Management"] },
      { title: "HR / People Manager", education: "Bachelor's or Master's in HR or psychology", demand: "Steady", global: "Every organisation needs people and culture specialists.", courses: ["Human Resource Management"] },
    ],
  },
  eng: {
    slug: "engineering", name: "Engineering", icon: "Cog", tint: "from-amber-500 to-brand-navy",
    summary: "Design, build and improve the structures, machines and energy systems we rely on.",
    sub: ["Mechanical Engineering", "Civil Engineering", "Electrical Engineering", "Renewable Energy"],
    skills: ["Maths and physics", "Hands-on problem solving", "Systems thinking"],
    careers: [
      { title: "Civil Engineer", education: "B.Tech/BE in Civil Engineering", demand: "High", global: "Infrastructure projects drive steady demand.", courses: ["Civil Engineering", "Structural Engineering"] },
      { title: "Mechanical Engineer", education: "B.Tech/BE in Mechanical Engineering", demand: "Steady", global: "Skills apply across manufacturing, automotive and energy.", courses: ["Mechanical Engineering", "Mechatronics"] },
      { title: "Electrical Engineer", education: "B.Tech/BE in Electrical or Electronics", demand: "High", global: "Power and electronics skills are widely needed.", courses: ["Electrical Engineering", "Power Systems"] },
      { title: "Renewable Energy Engineer", education: "Engineering degree, Master's in renewable energy helps", demand: "Growing", global: "Energy transition is creating new roles.", courses: ["Renewable Energy", "Sustainable Engineering"] },
      { title: "Robotics Engineer", education: "Engineering degree in mechatronics, electronics or CS", demand: "Growing", global: "Automation is expanding across industries.", courses: ["Robotics", "Mechatronics"] },
    ],
  },
  creative: {
    slug: "creative-arts-design", name: "Creative Arts & Design", icon: "Palette", tint: "from-pink-500 to-brand-navy",
    summary: "Turn ideas into visuals, stories, products and spaces.",
    sub: ["Graphic Design", "Animation", "Media & Communication", "Interior Design"],
    skills: ["Imagination", "Visual thinking", "Storytelling"],
    careers: [
      { title: "UX / Product Designer", education: "Degree in design, HCI or related; strong portfolio", demand: "High", global: "Product teams hire designers worldwide.", courses: ["Design", "Human-Computer Interaction"] },
      { title: "Graphic Designer", education: "Bachelor's in design or visual communication; portfolio", demand: "Steady", global: "Freelance and in-house paths both exist.", courses: ["Graphic Design", "Visual Communication"] },
      { title: "Animator / Motion Designer", education: "Degree or diploma in animation or multimedia", demand: "Growing", global: "Film, games and advertising all hire animators.", courses: ["Animation", "Multimedia"] },
      { title: "Content & Media Professional", education: "Bachelor's in media, journalism or communication", demand: "Steady", global: "Content roles span brands, media and platforms.", courses: ["Media & Communication", "Journalism"] },
      { title: "Interior Designer", education: "Bachelor's in interior design or architecture", demand: "Steady", global: "Residential and commercial design both offer careers.", courses: ["Interior Design", "Architecture"] },
    ],
  },
  social: {
    slug: "education-social-impact", name: "Education & Social Impact", icon: "GraduationCap", tint: "from-emerald-500 to-brand-navy",
    summary: "Teach, counsel and create change in communities.",
    sub: ["Teaching", "Psychology", "Social Work", "International Development"],
    skills: ["Empathy", "Communication", "Patience"],
    careers: [
      { title: "Teacher / Educator", education: "Bachelor's plus teaching qualification (B.Ed or equivalent)", demand: "Steady", global: "Registration rules differ for each country.", courses: ["Education", "Teaching"] },
      { title: "Psychologist / Counsellor", education: "Bachelor's and Master's in psychology; licensing varies", demand: "Growing", global: "Mental health awareness is increasing demand.", courses: ["Psychology", "Counselling"] },
      { title: "Social Worker", education: "Bachelor's or Master's in social work", demand: "Steady", global: "Professional registration requirements apply abroad.", courses: ["Social Work"] },
      { title: "International Development Professional", education: "Degree in development studies, economics or public policy", demand: "Steady", global: "NGOs and agencies work across borders.", courses: ["International Development", "Public Policy"] },
      { title: "Education Consultant", education: "Degree plus experience in education or counselling", demand: "Growing", global: "Study abroad and edtech sectors are expanding.", courses: ["Education", "Career Development"] },
    ],
  },
};

export const AREA_LIST = Object.entries(AREAS).map(([key, a]) => ({ key, ...a }));

const w = (o) => o; // weights: area key -> points

export const QUESTIONS = [
  { id: "activities", step: 0, title: "Which activities do you enjoy the most?", hint: "Select up to 3 options", max: 3, options: [
    { id: "people", label: "Working with people", emoji: "👥", w: w({ business: 1, social: 2 }) },
    { id: "tech", label: "Working with technology", emoji: "💻", w: w({ tech: 2, eng: 1 }) },
    { id: "help", label: "Helping and supporting others", emoji: "💙", w: w({ health: 2, social: 2 }) },
    { id: "solve", label: "Solving problems", emoji: "💡", w: w({ tech: 1, eng: 2, business: 1 }) },
    { id: "data", label: "Data and analysis", emoji: "📊", w: w({ tech: 2, business: 1 }) },
    { id: "plan", label: "Organising and planning", emoji: "🗓️", w: w({ business: 2, social: 1 }) },
    { id: "create", label: "Creative activities", emoji: "🎨", w: w({ creative: 3 }) },
    { id: "outdoor", label: "Outdoor / practical work", emoji: "🌿", w: w({ eng: 2, health: 1 }) },
    { id: "biz", label: "Business and entrepreneurship", emoji: "💼", w: w({ business: 3 }) },
  ]},
  { id: "subjects", step: 0, title: "Which subjects do you like the most?", hint: "Select up to 3 options", max: 3, options: [
    { id: "maths", label: "Mathematics", emoji: "➗", w: w({ tech: 2, eng: 2, business: 1 }) },
    { id: "physics", label: "Physics / Chemistry", emoji: "⚗️", w: w({ eng: 3, health: 1 }) },
    { id: "bio", label: "Biology", emoji: "🧬", w: w({ health: 3 }) },
    { id: "cs", label: "Computer Science", emoji: "⌨️", w: w({ tech: 3 }) },
    { id: "lang", label: "Languages and literature", emoji: "📚", w: w({ social: 2, creative: 2 }) },
    { id: "art", label: "Art and design", emoji: "🖌️", w: w({ creative: 3 }) },
    { id: "econ", label: "Economics / Commerce", emoji: "💹", w: w({ business: 3 }) },
    { id: "social", label: "History / Social studies", emoji: "🌍", w: w({ social: 3 }) },
  ]},
  { id: "strengths", step: 1, title: "What are you naturally good at?", hint: "Select up to 3 options", max: 3, options: [
    { id: "logic", label: "Logical thinking", emoji: "🧩", w: w({ tech: 2, eng: 2 }) },
    { id: "comm", label: "Communicating ideas", emoji: "🗣️", w: w({ business: 2, social: 2 }) },
    { id: "empathy", label: "Understanding people", emoji: "🤝", w: w({ health: 2, social: 2 }) },
    { id: "imagine", label: "Imagination", emoji: "✨", w: w({ creative: 3 }) },
    { id: "detail", label: "Detail and accuracy", emoji: "🔍", w: w({ health: 2, tech: 1, business: 1 }) },
    { id: "lead", label: "Leading others", emoji: "🧭", w: w({ business: 3 }) },
    { id: "build", label: "Building and fixing things", emoji: "🛠️", w: w({ eng: 3 }) },
    { id: "learn", label: "Learning quickly", emoji: "⚡", w: w({ tech: 1, health: 1, business: 1 }) },
  ]},
  { id: "weekend", step: 1, title: "What would you pick for a free weekend?", hint: "Choose one", max: 1, options: [
    { id: "build", label: "Build or fix something", emoji: "🔧", w: w({ eng: 3, tech: 1 }) },
    { id: "learn", label: "Learn how the body or nature works", emoji: "🔬", w: w({ health: 3 }) },
    { id: "make", label: "Design, draw or make content", emoji: "🎬", w: w({ creative: 3 }) },
    { id: "organise", label: "Plan an event or lead a group", emoji: "🎯", w: w({ business: 3 }) },
    { id: "volunteer", label: "Volunteer or teach someone", emoji: "🌱", w: w({ social: 3 }) },
    { id: "code", label: "Try a new app, game or code", emoji: "🕹️", w: w({ tech: 3 }) },
  ]},
  { id: "style", step: 2, title: "Which describes you best?", hint: "Choose one", max: 1, options: [
    { id: "analyst", label: "Curious analyst: I like finding out why", emoji: "🔎", w: w({ tech: 2, eng: 1, health: 1 }) },
    { id: "helper", label: "Caring helper: I like supporting people", emoji: "🫶", w: w({ health: 2, social: 2 }) },
    { id: "dreamer", label: "Creative dreamer: I like new ideas", emoji: "🌈", w: w({ creative: 3 }) },
    { id: "leader", label: "Organised leader: I like making things happen", emoji: "🚀", w: w({ business: 3 }) },
    { id: "doer", label: "Hands-on doer: I like practical work", emoji: "🧰", w: w({ eng: 3 }) },
  ]},
  { id: "workplace", step: 2, title: "Where can you see yourself working?", hint: "Choose one", max: 1, options: [
    { id: "office", label: "Office or lab with computers", emoji: "🖥️", w: w({ tech: 3 }) },
    { id: "clinic", label: "Hospital, clinic or community", emoji: "🏥", w: w({ health: 3, social: 1 }) },
    { id: "studio", label: "Studio or creative space", emoji: "🎞️", w: w({ creative: 3 }) },
    { id: "corp", label: "Corporate office or startup", emoji: "🏢", w: w({ business: 3 }) },
    { id: "field", label: "Site, workshop or outdoors", emoji: "🏗️", w: w({ eng: 3 }) },
    { id: "school", label: "School, NGO or public service", emoji: "🏫", w: w({ social: 3 }) },
  ]},
  { id: "values", step: 3, title: "What matters most in your career?", hint: "Select up to 2 options", max: 2, options: [
    { id: "money", label: "Strong earning potential", emoji: "💰", w: w({ business: 2, tech: 2, health: 1 }) },
    { id: "impact", label: "Helping people", emoji: "🤲", w: w({ health: 2, social: 2 }) },
    { id: "creativity", label: "Creative freedom", emoji: "🎨", w: w({ creative: 3 }) },
    { id: "stability", label: "Job stability", emoji: "🛡️", w: w({ health: 2, social: 1, eng: 1 }) },
    { id: "global", label: "Global opportunities", emoji: "🌐", w: w({ tech: 2, eng: 1, health: 1, business: 1 }) },
    { id: "leadership", label: "Leading teams", emoji: "🏆", w: w({ business: 3 }) },
  ]},
  { id: "stage", step: 3, title: "Where are you in your journey right now?", hint: "Choose one", max: 1, options: [
    { id: "school", label: "School (Class 8 to 10)", emoji: "🎒", w: {} },
    { id: "senior", label: "Class 11 or 12", emoji: "📘", w: {} },
    { id: "ug", label: "College / undergraduate", emoji: "🎓", w: {} },
    { id: "grad", label: "Graduate or working", emoji: "💼", w: {} },
  ]},
];

export const WHAT_YOU_GET = [
  { icon: "Target", title: "Personalised career recommendations", text: "Top career options based on your profile.", tint: "bg-brand-mint" },
  { icon: "GraduationCap", title: "Recommended courses", text: "Relevant courses and specialisations.", tint: "bg-brand-lilac" },
  { icon: "Globe2", title: "Best study destinations", text: "Countries that suit your career goals.", tint: "bg-brand-sky" },
  { icon: "ListChecks", title: "Clear next steps", text: "What to study and do next.", tint: "bg-brand-peach" },
  { icon: "BarChart3", title: "Career insights report", text: "Download a detailed report to keep.", tint: "bg-brand-lilac" },
];
