export const site = {
  name: "Girish Parmar",
  legalName: "Girishkumar Ratilal Parmar",
  kicker: "Excel · AI · Power BI",
  title: "Girish Parmar | Excel, AI and Power BI",
  description:
    "Girish Parmar teaches Microsoft Excel with AI, how to get a useful answer from AI, and Power BI. For students and working professionals who want a stronger skill or a second income.",
  email: "contact@awakeninsight.in",
  location: "Navagam, Kamrej, Surat 394185",
  proof: "18 years of experience in a public sector company",
  principle:
    "Build one system that solves the next problem in less time, and leaves less work for the future.",
  businesses: ["Awaken Insight", "OLMA.in", "Dhyanarth Ventures"],
};

export const whatsapp = {
  href: "https://wa.me/917619076151",
  number: "7619076151",
  label: "WhatsApp Girish",
  sticky: "WhatsApp",
  note: "Business WhatsApp only. Tell me the skill you want to improve, or the income goal.",
};

export const education = [
  {
    degree: "Bachelor of Science (Mathematics)",
    detail: "Saurashtra University, Rajkot · 2005",
  },
  {
    degree: "Post Graduate Diploma in Computer Applications",
    detail: "Saurashtra University, Rajkot · 2006",
  },
  {
    degree: "Bachelor of Education",
    detail: "Saurashtra University, Rajkot · First Class · 2007",
  },
];

export type Certificate = {
  id: string;
  name: string;
  detail: string;
  knowledge: string;
  href?: string;
  image?: boolean;
};

export const importantCertificates: Certificate[] = [
  {
    id: "quantsapp",
    name: "Quantsapp Option Certification Level 2",
    detail: "Batch 6 · 24 October 2023 to 8 February 2024",
    knowledge: "Options systems for different market conditions, live market practice, and how to read and trade options with a plan.",
    href: "/cert-quantsapp.jpg",
    image: true,
  },
  {
    id: "epat-excellence",
    name: "EPAT Certificate of Excellence",
    detail: "Executive Programme in Algorithmic Trading · QuantInsti · Issued 11 December 2026",
    knowledge: "Algorithmic trading from idea to code: statistics, market microstructure, options, portfolio risk, machine learning, and a proctored final exam.",
    href: "/cert-epat.png",
    image: true,
  },
];

export const epatCertificates: Certificate[] = [
  { id: "primer-macro", name: "Primer 1: Macroeconomics", detail: "29 April 2025", knowledge: "How the economy moves prices: rates, growth, inflation, and the link to markets.", href: "/certs/primer-macro.pdf" },
  { id: "primer-markets", name: "Primer 2: Stock Market Basics", detail: "4 May 2025", knowledge: "How markets are organised, how an order works, and the basics of stocks and derivatives.", href: "/certs/primer-markets.pdf" },
  { id: "primer-excel", name: "Primer 3: Excel", detail: "4 May 2025", knowledge: "Excel for market work: clean data, formulas, and a first check of a number before code.", href: "/certs/primer-excel.pdf" },
  { id: "epat-start", name: "Getting Started with EPAT", detail: "27 May 2025", knowledge: "How the EPAT programme is built, and the path from lecture to exam.", href: "/certs/epat-start.pdf" },
  { id: "primer-stats", name: "Primer 4: Statistics", detail: "13 July 2025", knowledge: "Statistics used before a strategy: mean, spread, and what a number does and does not prove.", href: "/certs/primer-stats.pdf" },
  { id: "tbp", name: "Trading and Back-testing Platforms", detail: "13 September 2025", knowledge: "How to test a strategy on past data, and what a back-test can hide.", href: "/certs/tbp.pdf" },
  { id: "mmt", name: "Market Microstructure for Trading", detail: "24 September 2025", knowledge: "How orders meet, how spreads form, and why the book matters to a trade.", href: "/certs/mmt.pdf" },
  { id: "asq", name: "Advanced Statistics for Quant Strategies", detail: "5 January 2026", knowledge: "Statistics used to build and test a quantitative strategy.", href: "/certs/asq.pdf" },
  { id: "sfm", name: "Statistics for Financial Markets", detail: "26 April 2026", knowledge: "Market data, returns, and the statistics used to read them.", href: "/certs/sfm.pdf" },
  { id: "ots", name: "Options Trading and Strategies", detail: "19 August 2026", knowledge: "Options pricing, Greeks, and strategies that can be coded.", href: "/certs/ots.pdf" },
  { id: "mlt", name: "Machine Learning for Trading", detail: "19 August 2026", knowledge: "Where machine learning helps a trading idea, and where it fails.", href: "/certs/mlt.pdf" },
  { id: "prm", name: "Portfolio Optimization and Risk Management", detail: "19 August 2026", knowledge: "How to size a book, measure risk, and keep one loss from ending the system.", href: "/certs/prm.pdf" },
  { id: "tio", name: "Trading Tech, Infra and Operations", detail: "19 August 2026", knowledge: "The systems behind a live trade: data, execution, and the operations that keep it running.", href: "/certs/tio.pdf" },
];

export const certificates: Certificate[] = [
  { id: "ncc", name: "NCC B Certificate", detail: "B Grade · 2003", knowledge: "Discipline, field training, and working as part of a unit." },
  { id: "microsoft-office", name: "Microsoft Office", detail: "2006", knowledge: "Word, Excel, and PowerPoint for daily office work." },
  { id: "future-university", name: "Algorithmic Trading", detail: "Future University · Aseem Singhal", knowledge: "How to turn a trading idea into a rule that can be tested." },
  { id: "stockedge", name: "Market certificates", detail: "StockEdge and QuantInsti", knowledge: "Market reading, screeners, and short courses in quantitative trading." },
  { id: "b10x", name: "B10x", detail: "Artificial intelligence", knowledge: "Using AI tools to get a useful result from a clear request." },
  { id: "ira", name: "IRA Skill", detail: "Silver Club · Quantum Club", knowledge: "Language, habits, and how a message lands with another person." },
];

export const allCertificates: Certificate[] = [
  ...importantCertificates,
  ...epatCertificates,
  ...certificates,
];

export function getCertificate(id: string) {
  const index = allCertificates.findIndex((item) => item.id === id);
  if (index < 0) return null;
  return {
    current: allCertificates[index],
    previous: index > 0 ? allCertificates[index - 1] : null,
    next: index < allCertificates.length - 1 ? allCertificates[index + 1] : null,
  };
}

export const companyPath = [
  { role: "Junior Assistant", detail: "Joined May 2008" },
  { role: "Senior Assistant", detail: "Promoted December 2012" },
  { role: "Deputy Superintendent of Accounts", detail: "Promoted December 2013" },
  { role: "Superintendent of Accounts", detail: "Promoted December 2020" },
];

export const currentPosting = "Expenditure Section (Section Head)";

export const companyStory =
  "I joined as a Junior Assistant in May 2008. I was promoted to Senior Assistant in December 2012, then to Deputy Superintendent of Accounts in December 2013, and to Superintendent of Accounts in December 2020. I currently work as Section Head in the Expenditure Section.";

export const experience = [
  {
    role: "Computer class assistant",
    detail: "MS Office, Rajkot · part time · 2006–07",
  },
  {
    role: "Computer teacher",
    detail: "Secondary school, STD-10 · part time · 2007–08",
  },
];

export const products = [
  {
    title: "Microsoft Excel with AI",
    audience: "Students and working professionals",
    description:
      "Use Excel and AI together to improve the skill, or to build a second source of income.",
  },
  {
    title: "Communicate with AI",
    audience: "Students and working professionals",
    description:
      "Ask so the model returns the output you wanted, not a generic answer.",
  },
  {
    title: "Power BI",
    audience: "Students and working professionals",
    description:
      "Build reports people can read, and use the skill as a second income.",
  },
];

export const comingNext = [
  "Neuro-linguistic programming",
  "Stock trading, options, and algorithmic trading",
];

export const practice = [
  {
    title: "Trading and research",
    body: "Quantitative research, analysis, and algorithmic trading. Study through StockEdge, Future University, Quantsapp, and QuantInsti.",
  },
  {
    title: "Data",
    body: "Data science with Krish Naik Academy. Data analytics with TheIScale.",
  },
  {
    title: "Mind and language",
    body: "Neuro-linguistic programming with Yogendra Singh (YSR), cognitive bias, emotional intelligence, and personality.",
  },
  {
    title: "Selling and health practice",
    body: "Freelance coaching through IRA Skill. Selling practice, including Amazon selling. A personal standard of a fit body and a clear mind.",
  },
];

export const highlights = [
  "Superintendent of Accounts, Expenditure Section (Section Head). In the company since May 2008.",
  "Bachelor in Mathematics, computer applications, and education from Saurashtra University, Rajkot.",
  "Trains people to get a useful result from AI in my company.",
  "Ongoing programs in Excel with AI, AI communication, and Power BI.",
];

export const philosophy = [
  "Help the person who is stuck, with a problem-solving skill.",
  "Keep learning across trading, data, language, AI, and automation.",
  "Create one system that reduces the effort next time.",
];

export const promos = [
  {
    title: "girishparmar.in",
    description: "Personal site.",
    href: "https://girishparmar.in",
  },
  {
    title: "Awaken Insight",
    description: "Business site.",
    href: "https://awakeninsight.in",
  },
  {
    title: "OLMA.in",
    description: "Courses.",
    href: "https://olma.in",
  },
];
