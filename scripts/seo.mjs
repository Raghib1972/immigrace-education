// Runs after `vite build` (npm "postbuild"). Generates dist/sitemap.xml and one HTML file per
// public route with its own <title>, description and social tags, so Google, WhatsApp and
// Facebook previews are correct for every page. The app itself still renders client-side.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const SITE = "https://immigraceducation.com";
const DIST = path.resolve("dist");
const load = (p) => import(pathToFileURL(path.resolve(p)).href);
const { POSTS } = await load("src/data/blogPosts.js");
const { COUNTRIES } = await load("src/data/countries.js");
const { TESTS } = await load("src/data/prepData.js");
const { AREA_LIST } = await load("src/data/careerData.js");

const pages = [
  ["/", null, "Discover the career, education and global opportunities that fit you. Career assessment, study abroad guidance and IELTS, PTE, TOEFL preparation.", 1.0],
  ["/career", "Career Discovery", "Take a free 5-minute career assessment and get personalised career matches, courses and study destinations.", 0.9],
  ["/career/counselling", "Career Counselling", "Book a free 1:1 career counselling session with Immigrace. Online or in-person, for students and parents.", 0.8],
  ["/education", "Find the Right Course", "Know your career goal? See the degrees and courses that lead there and where you can study them.", 0.7],
  ["/study-abroad", "Study Abroad", "Compare Australia, New Zealand, Canada, the USA, the UK and Germany: costs, requirements, visas and post-study work for Indian students.", 0.9],
  ["/study-abroad/eligibility", "Eligibility Checker", "Check how realistic your profile is for studying in Australia and New Zealand.", 0.7],
  ["/study-abroad/country-quiz", "Which Country Should I Study In?", "Answer 6 questions and get a personalised ranking of study destinations.", 0.7],
  ["/preparation", "Test Preparation", "Expert-led IELTS, PTE and TOEFL preparation with live classes, practice and mock tests. Plus French and German.", 0.9],
  ["/preparation/test-selector", "Which Test Should I Take?", "Answer 8 questions and get a recommendation for IELTS, PTE or TOEFL.", 0.7],
  ["/preparation/languages", "French & German Courses", "French and German language courses from A1 to B2 for study, work and life abroad.", 0.6],
  ["/preparation/mock-test", "Free Mini Mock Test", "A quick 10-question English check to see where you stand before IELTS, PTE or TOEFL.", 0.6],
  ["/blog", "Blog", "Career, study abroad and test preparation guides from the Immigrace team.", 0.7],
  ["/resources/faqs", "Frequently Asked Questions", "Answers on careers, studying abroad, English tests and working with Immigrace.", 0.6],
  ["/success-stories", "Student Stories", "Hear from students who found direction and took the next step with Immigrace.", 0.5],
  ["/about", "About Us", "Immigrace helps students discover their path, choose the right education and go wherever it takes them.", 0.6],
  ["/contact", "Contact", "Book a free consultation or contact Immigrace by phone, WhatsApp or email.", 0.8],
  ["/privacy", "Privacy Policy", "How Immigrace collects, uses and protects your information.", 0.2],
  ["/terms", "Terms of Service", "Terms for using Immigrace services and website.", 0.2],
  ["/refund", "Refund Policy", "Immigrace refund and cancellation policy.", 0.2],
];
Object.values(TESTS).forEach((t) => pages.push([`/preparation/${t.slug}`, `${t.name} Preparation`, `${t.name} preparation: format, scoring, who it suits, and our courses. ${t.tagline}`, 0.8]));
Object.values(COUNTRIES).forEach((c) => pages.push([`/study-abroad/${c.slug}`, `Study in ${c.name}`,
  c.status === "active" ? `${c.name} study guide: costs, intakes, requirements, visa steps and post-study work for Indian students.` : `${c.name} study guide coming soon. Talk to Immigrace about your options.`, c.status === "active" ? 0.9 : 0.3]));
AREA_LIST.forEach((a) => pages.push([`/career/areas/${a.slug}`, a.name, a.summary, 0.5]));
POSTS.forEach((p) => pages.push([`/blog/${p.slug}`, p.title, p.excerpt, 0.6, p.date]));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const base = fs.readFileSync(path.join(DIST, "index.html"), "utf8");

function inject(html, { title, desc, url }) {
  const full = title ? `${title} | Immigrace` : "Immigrace | Career. Education. Global Opportunities.";
  const rep = (re, val) => { if (!re.test(html)) throw new Error("template tag missing: " + re); html = html.replace(re, val); };
  rep(/<title>[^<]*<\/title>/, `<title>${esc(full)}</title>`);
  rep(/(<meta name="description" content=")[^"]*(")/, `$1${esc(desc)}$2`);
  rep(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(full)}$2`);
  rep(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(desc)}$2`);
  rep(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  rep(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(full)}$2`);
  rep(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(desc)}$2`);
  rep(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  return html;
}

let n = 0;
for (const [route, title, desc] of pages) {
  if (route === "/") continue; // index.html keeps the homepage meta
  const file = path.join(DIST, route.slice(1) + ".html"); // with cleanUrls, /about serves about.html
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, inject(base, { title, desc, url: SITE + route }));
  n++;
}

const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  pages.map(([r, , , pri, date]) => `  <url><loc>${SITE}${r === "/" ? "" : r}</loc><lastmod>${date || today}</lastmod><priority>${pri}</priority></url>`).join("\n") + `\n</urlset>\n`;
fs.writeFileSync(path.join(DIST, "sitemap.xml"), xml);
console.log(`seo: ${n} route pages + sitemap with ${pages.length} URLs`);
