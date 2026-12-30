export type Locale = "en" | "fr";
export const locales: Locale[] = ["en", "fr"];

/** Text that exists in both languages. */
export type Text = Record<Locale, string>;

export type Figure = { src: string; width: number; height: number; alt: Text; caption: Text };

export type CaseStudy = {
  id: string;
  name: Text;
  context: Text;
  problem: Text;
  role: Text;
  flow: Text[];
  work: Text[];
  results: { value: Text; label: Text }[];
  technologies: string[];
  liveUrl?: string;
  figures: Figure[];
};

export type SmallProject = {
  name: Text;
  context: Text;
  description: Text;
  technologies: string[];
  figures: Figure[];
};

export type Experience = {
  /** Leave out when the job title is not confirmed yet. */
  title?: Text;
  company: string;
  period: Text;
  location?: Text;
  points: Text[];
  technologies: string[];
  link?: { url: string; label: Text };
};

export const contactInfo = {
  email: "dhia.bencheikh@esprit.tn",
  linkedin: "https://www.linkedin.com/in/dhiabencheikh",
  github: "https://github.com/dhiabench",
  location: { en: "Tunis, Tunisia", fr: "Tunis, Tunisie" } satisfies Text,
};

/**
 * Resume download. Put the PDFs in /public and set the paths here, for example
 * { en: "/resume-en.pdf", fr: "/resume-fr.pdf" }. The buttons stay hidden for a
 * language that has no file. Check that a PDF has no phone number before adding it.
 */
export const resumeFiles: Partial<Record<Locale, string>> = {};

export const ui = {
  skip: { en: "Skip to content", fr: "Aller au contenu" },
  menu: { en: "Menu", fr: "Menu" },
  primaryNav: { en: "Main navigation", fr: "Navigation principale" },
  language: { en: "Language", fr: "Langue" },
  resume: { en: "Download resume", fr: "Télécharger le CV" },
  contactMe: { en: "Contact me", fr: "Me contacter" },
  viewProjects: { en: "View projects", fr: "Voir les projets" },
  portrait: { en: "Portrait of Dhia Ben Cheikh", fr: "Portrait de Dhia Ben Cheikh" },
  keyFigures: { en: "Key figures", fr: "Chiffres clés" },
  problem: { en: "The problem", fr: "Le problème" },
  role: { en: "My role", fr: "Mon rôle" },
  flow: { en: "How the data moves", fr: "Le parcours des données" },
  work: { en: "What I did", fr: "Ce que j’ai réalisé" },
  results: { en: "Results", fr: "Résultats" },
  tools: { en: "Tools", fr: "Outils" },
  live: { en: "Visit the live site", fr: "Voir le site en ligne" },
  screenshots: { en: "More screenshots", fr: "Plus de captures d’écran" },
  onlyScreenshots: { en: "Screenshots", fr: "Captures d’écran" },
  newTab: { en: "(opens in a new tab)", fr: "(nouvel onglet)" },
  otherProjects: { en: "Other projects", fr: "Autres projets" },
  email: { en: "Email", fr: "E-mail" },
  location: { en: "Location", fr: "Lieu" },
  top: { en: "Back to top", fr: "Haut de page" },
} satisfies Record<string, Text>;

export const nav: { id: string; label: Text }[] = [
  { id: "projects", label: { en: "Projects", fr: "Projets" } },
  { id: "experience", label: { en: "Experience", fr: "Expérience" } },
  { id: "skills", label: { en: "Skills", fr: "Compétences" } },
  { id: "education", label: { en: "Education", fr: "Formation" } },
  { id: "contact", label: { en: "Contact", fr: "Contact" } },
];

export const hero = {
  name: "Dhia Ben Cheikh",
  role: "Analytics Engineer",
  statement: {
    en: "I turn scattered public data into reliable models and dashboards.",
    fr: "Je transforme des données publiques dispersées en modèles fiables et en tableaux de bord.",
  } satisfies Text,
  description: {
    en: "5 years of experience in public data: Python and SQL pipelines, data modeling, indicators and dashboards. I also build generative AI tools.",
    fr: "5 ans d’expérience dans la donnée publique : pipelines Python et SQL, modélisation, indicateurs et tableaux de bord. Je conçois aussi des outils d’IA générative.",
  } satisfies Text,
};

export const keyFigures: { value: Text; label: Text }[] = [
  { value: { en: "3,000+", fr: "3 000+" }, label: { en: "datasets integrated", fr: "jeux de données intégrés" } },
  { value: { en: "80+", fr: "80+" }, label: { en: "public data sources", fr: "sources de données publiques" } },
  { value: { en: "500+", fr: "500+" }, label: { en: "public websites evaluated", fr: "sites web publics évalués" } },
  { value: { en: "35,000+", fr: "35 000+" }, label: { en: "visits to the Arkam platform", fr: "visites sur la plateforme Arkam" } },
];

const asset = (file: string) => `/project-assets/${file}`;

export const caseStudies: CaseStudy[] = [
  {
    id: "arkam",
    name: { en: "Arkam", fr: "Arkam" },
    context: { en: "Open data platform, Idaraty with Tunisia’s National Institute of Statistics (INS)", fr: "Plateforme open data, Idaraty avec l’Institut National de la Statistique (INS)" },
    problem: {
      en: "Socio-economic figures are published by dozens of institutions, in different places and formats. Journalists, citizens and decision-makers struggle to find and compare them.",
      fr: "Les chiffres socio-économiques sont publiés par des dizaines d’institutions, à des endroits et dans des formats différents. Journalistes, citoyens et décideurs peinent à les trouver et à les comparer.",
    },
    role: { en: "Data Engineer and Data Analyst at Idaraty, from 2022.", fr: "Data Engineer et Data Analyst chez Idaraty, à partir de 2022." },
    flow: [
      { en: "80+ public sources", fr: "80+ sources publiques" },
      { en: "Automated integration", fr: "Intégration automatisée" },
      { en: "Cleaning and structuring", fr: "Nettoyage et structuration" },
      { en: "Charts and downloads", fr: "Graphiques et fichiers" },
    ],
    work: [
      { en: "Collected, integrated and processed 3,000+ datasets.", fr: "Collecte, intégration et traitement de plus de 3 000 jeux de données." },
      { en: "Built automated pipelines to integrate and transform data from many sources.", fr: "Développement de pipelines automatisés d’intégration et de transformation de données multi-sources." },
      { en: "Structured inconsistent data so it could be analyzed, charted and downloaded.", fr: "Structuration de données hétérogènes pour l’analyse, la visualisation et le téléchargement." },
    ],
    results: [
      { value: { en: "35,000+", fr: "35 000+" }, label: { en: "platform visits", fr: "visites sur la plateforme" } },
      { value: { en: "10,000+", fr: "10 000+" }, label: { en: "subscribers from a campaign I contributed to", fr: "abonnés grâce à une campagne à laquelle j’ai contribué" } },
    ],
    technologies: ["Python", "SQL", "JavaScript", "API", "Streamlit"],
    liveUrl: "https://arkam.africa/",
    figures: [
      { src: asset("arkam3.png"), width: 1614, height: 915, alt: { en: "Arkam line chart of meat production in Tunisia by type, 2014 to 2022, with its sources and a download button", fr: "Graphique Arkam de la production de viande en Tunisie par type, de 2014 à 2022, avec ses sources et un bouton de téléchargement" }, caption: { en: "Every chart shows its sources and can be downloaded.", fr: "Chaque graphique indique ses sources et peut être téléchargé." } },
      { src: asset("arkam1.png"), width: 1847, height: 915, alt: { en: "Arkam home page", fr: "Page d’accueil d’Arkam" }, caption: { en: "Home page", fr: "Page d’accueil" } },
      { src: asset("arkam2.png"), width: 1719, height: 898, alt: { en: "Arkam overview of countries, topics, filters and sources", fr: "Présentation des pays, thèmes, filtres et sources d’Arkam" }, caption: { en: "Topics, filters and sources", fr: "Thèmes, filtres et sources" } },
    ],
  },
  {
    id: "accessibility-framework",
    name: { en: "Web accessibility diagnostic framework", fr: "Framework de diagnostic de l’accessibilité web" },
    context: { en: "Final-year engineering project at Idaraty, June to December 2025", fr: "Projet de fin d’études d’ingénieur chez Idaraty, juin à décembre 2025" },
    problem: {
      en: "Checking a public website against accessibility rules took many manual steps, and each report was slow to produce.",
      fr: "Vérifier l’accessibilité d’un site public demandait beaucoup de contrôles manuels, et chaque rapport était long à produire.",
    },
    role: { en: "I designed and built the framework: data collection, data model, indicators, dashboards and reports.", fr: "J’ai conçu et développé le framework : collecte, modèle de données, indicateurs, tableaux de bord et rapports." },
    flow: [
      { en: "Lighthouse scan", fr: "Scan Lighthouse" },
      { en: "Transform the JSON", fr: "Transformation du JSON" },
      { en: "Expert review", fr: "Révision par l’expert" },
      { en: "Dashboard and PDF", fr: "Tableau de bord et PDF" },
    ],
    work: [
      { en: "Wrote Python scripts to collect, transform and analyze the scan results.", fr: "Scripts Python de collecte, de transformation et d’analyse des résultats de scan." },
      { en: "Designed a data model for accessibility evaluations.", fr: "Conception d’un modèle de données pour l’évaluation de l’accessibilité." },
      { en: "Defined indicators for compliance rate, severity and which fixes to do first.", fr: "Calcul d’indicateurs : taux de conformité, sévérité et priorisation des corrections." },
      { en: "Built interactive Streamlit dashboards and automatic PDF reports.", fr: "Tableaux de bord Streamlit interactifs et rapports PDF automatiques." },
    ],
    results: [
      { value: { en: "70%", fr: "70 %" }, label: { en: "less time to produce a report", fr: "de temps en moins pour produire un rapport" } },
      { value: { en: "50–60%", fr: "50 à 60 %" }, label: { en: "fewer manual checks", fr: "de contrôles manuels en moins" } },
    ],
    technologies: ["Python", "Lighthouse CLI", "Streamlit", "JSON", "WCAG"],
    figures: [
      { src: asset("semi-automatedframework-batchanalysischart1.png"), width: 1617, height: 828, alt: { en: "Dashboard of consolidated indicators across several sites: global score, median, compliance and most frequent problems", fr: "Tableau des indicateurs consolidés de plusieurs sites : score global, médiane, conformité et problèmes les plus fréquents" }, caption: { en: "Indicators across several sites in one view.", fr: "Les indicateurs de plusieurs sites dans une seule vue." } },
      { src: asset("semi-automatedframework-dashboard1.png"), width: 1065, height: 707, alt: { en: "Main dashboard with score, pages audited, failed audits and effort needed", fr: "Tableau de bord principal : score, pages auditées, audits en échec et effort nécessaire" }, caption: { en: "Results for one site", fr: "Résultats pour un site" } },
      { src: asset("semi-automatedframework-dashboard3.png"), width: 1136, height: 572, alt: { en: "Bar chart of the ten most frequent accessibility problems", fr: "Graphique des dix problèmes d’accessibilité les plus fréquents" }, caption: { en: "Ten most frequent problems", fr: "Dix problèmes les plus fréquents" } },
      { src: asset("semi-automatedframework-dashboard4.png"), width: 1142, height: 581, alt: { en: "Bar chart of compliance by WCAG level A, AA and AAA", fr: "Graphique de conformité par niveau WCAG A, AA et AAA" }, caption: { en: "Compliance by WCAG level", fr: "Conformité par niveau WCAG" } },
    ],
  },
  {
    id: "observatory",
    name: { en: "Digital Administration Observatory", fr: "Observatoire de l’Administration Digitale" },
    context: { en: "Monitoring of Tunisian public websites, Idaraty", fr: "Suivi des sites web publics tunisiens, Idaraty" },
    problem: {
      en: "Public institutions need a clear view of how well their websites work and what to improve.",
      fr: "Les institutions publiques ont besoin d’une vision claire de la qualité de leurs sites web et des améliorations à apporter.",
    },
    role: { en: "Web accessibility analyst at Idaraty, from 2021.", fr: "Analyste en accessibilité web chez Idaraty, à partir de 2021." },
    flow: [
      { en: "500+ public websites", fr: "500+ sites publics" },
      { en: "100+ indicators", fr: "100+ indicateurs" },
      { en: "4 themes", fr: "4 axes" },
      { en: "Reports for institutions", fr: "Rapports aux institutions" },
    ],
    work: [
      { en: "Evaluated 500+ public websites on accessibility, performance and availability.", fr: "Évaluation de plus de 500 sites publics : accessibilité, performance et disponibilité." },
      { en: "Produced analysis tables and reports for public institutions, and contributed to custom reports for public and private organizations.", fr: "Production de tableaux d’analyse et de rapports pour les institutions publiques, et participation à des rapports personnalisés pour des organisations publiques et privées." },
      { en: "Audited 4 government websites against WCAG 2.1, with detailed findings and technical recommendations.", fr: "Audit de 4 sites administratifs selon les WCAG 2.1, avec constats détaillés et recommandations techniques." },
    ],
    results: [
      { value: { en: "500+", fr: "500+" }, label: { en: "websites evaluated", fr: "sites évalués" } },
      { value: { en: "4", fr: "4" }, label: { en: "government websites audited in depth", fr: "sites administratifs audités en détail" } },
    ],
    technologies: ["Python", "Lighthouse CLI", "KPI", "WCAG 2.1"],
    liveUrl: "https://idaraty.tn/fr/observatoire",
    figures: [
      { src: asset("OAD3.png"), width: 1679, height: 914, alt: { en: "Observatory summary: 148 sites with good performance, 223 out of service, and a chart of performance scores", fr: "Résumé de l’Observatoire : 148 sites performants, 223 hors service et un graphique des notes de performance" }, caption: { en: "Summary of public websites, July 2023.", fr: "État des sites publics, juillet 2023." } },
      { src: asset("OAD2.png"), width: 1686, height: 913, alt: { en: "The four themes: availability, performance, accessibility and search ranking", fr: "Les quatre axes : disponibilité, performances, accessibilité et référencement" }, caption: { en: "Four evaluation themes", fr: "Quatre axes d’évaluation" } },
      { src: asset("OAD1.png"), width: 1901, height: 919, alt: { en: "Observatory home page", fr: "Page d’accueil de l’Observatoire" }, caption: { en: "Home page", fr: "Page d’accueil" } },
    ],
  },
];

export const smallProjects: SmallProject[] = [
  {
    name: { en: "Crowdfunding platform with ETL and reporting", fr: "Plateforme de crowdfunding avec ETL et reporting" },
    context: { en: "Bachelor’s final project at Trivaw, March to June 2021", fr: "Projet de fin de licence chez Trivaw, mars à juin 2021" },
    description: {
      en: "I developed the platform, designed the Talend pipeline and the campaign data model, then built Power BI dashboards to follow campaigns and user behavior.",
      fr: "J’ai développé la plateforme, conçu le pipeline Talend et le modèle de données des campagnes, puis créé les tableaux de bord Power BI pour suivre les campagnes et le comportement des utilisateurs.",
    },
    technologies: ["Talend", "Power BI", "MEAN Stack"],
    figures: [
      { src: asset("crowdfunding-1.png"), width: 1319, height: 740, alt: { en: "Power BI page with contributions, projects, contributors and success rate", fr: "Page Power BI : contributions, projets, contributeurs et taux de réussite" }, caption: { en: "Performance indicators in Power BI", fr: "Indicateurs de performance dans Power BI" } },
      { src: asset("crowdfunding-3.png"), width: 1325, height: 749, alt: { en: "Power BI page with success rate by month, field and region", fr: "Page Power BI : taux de réussite par mois, domaine et région" }, caption: { en: "Success rate by month, field and region", fr: "Taux de réussite par mois, domaine et région" } },
      { src: asset("crowdfunding-2.png"), width: 1324, height: 746, alt: { en: "Power BI page with contributions over time", fr: "Page Power BI : évolution des contributions" }, caption: { en: "Contributions over time", fr: "Évolution des contributions" } },
    ],
  },
  {
    name: { en: "AI assistant for delivery drivers", fr: "Assistant IA pour livreurs" },
    context: { en: "Freelance, April to May 2026", fr: "Freelance, avril à mai 2026" },
    description: {
      en: "A Telegram assistant that helps drivers choose a route. It combines live weather, traffic, accidents and road closures, suggests a better route and estimates fuel use.",
      fr: "Un assistant Telegram qui aide les livreurs à choisir leur trajet. Il combine météo, trafic, accidents et routes bloquées en temps réel, propose un meilleur itinéraire et estime la consommation de carburant.",
    },
    technologies: ["Python", "OpenClaw", "Google APIs", "Telegram Bot"],
    figures: [],
  },
];

export const experience: Experience[] = [
  {
    company: "Doctopass International",
    period: { en: "Since September 2026", fr: "Depuis septembre 2026" },
    points: [],
    technologies: [],
  },
  {
    title: { en: "AI Engineer", fr: "AI Engineer" },
    company: "Freelance",
    period: { en: "April to May 2026", fr: "Avril à mai 2026" },
    location: { en: "Remote", fr: "Télétravail" },
    points: [
      { en: "Built a Telegram assistant that supports delivery drivers during their trips.", fr: "Développement d’un assistant Telegram qui accompagne les livreurs pendant leurs trajets." },
      { en: "Connected live weather, traffic, accident and road closure data.", fr: "Intégration en temps réel de la météo, du trafic, des accidents et des blocages de routes." },
    ],
    technologies: ["Python", "OpenClaw", "Google APIs", "Telegram Bot"],
  },
  {
    title: { en: "Data Analyst (BI)", fr: "Data Analyst (Analyste BI)" },
    company: "Idaraty",
    period: { en: "From September 2021", fr: "À partir de septembre 2021" },
    location: { en: "Tunis, Tunisia", fr: "Tunis, Tunisie" },
    points: [
      { en: "Automated data pipelines and reporting in Python and SQL.", fr: "Automatisation des pipelines de données et du reporting en Python et SQL." },
      { en: "Turned public sector data into dashboards, charts and infographics.", fr: "Conception de tableaux de bord, graphiques et infographies à partir de données du secteur public." },
      { en: "Worked with the Access to Information Authority (INAI) on its first digital annual report: data structure, content coordination and the official presentation.", fr: "Collaboration avec l’Instance d’Accès à l’Information (INAI) sur son premier rapport annuel numérique : structuration des données, coordination du contenu et présentation officielle." },
      { en: "Co-led a data visualization workshop at the Institute of Press and Information Sciences (IPSI).", fr: "Co-animation d’un atelier de data visualisation à l’Institut de Presse et des Sciences de l’Information (IPSI)." },
    ],
    technologies: ["Python", "SQL", "Streamlit", "JavaScript"],
    link: { url: "https://idaraty.tn/fr/rapports/inai-2020-2021", label: { en: "See the INAI report", fr: "Voir le rapport de l’INAI" } },
  },
];

export const skills: { label: Text; items: Text }[] = [
  { label: { en: "Languages", fr: "Langages" }, items: { en: "Python, SQL, R, JavaScript", fr: "Python, SQL, R, JavaScript" } },
  { label: { en: "Data engineering", fr: "Data engineering" }, items: { en: "ETL (Talend, Python), pipelines, data transformation and modeling, REST API integration", fr: "ETL (Talend, Python), pipelines, transformation et modélisation de données, intégration d’API REST" } },
  { label: { en: "BI and visualization", fr: "BI et visualisation" }, items: { en: "Power BI, Streamlit, KPIs, automated reporting", fr: "Power BI, Streamlit, KPI, reporting automatisé" } },
  { label: { en: "Databases", fr: "Bases de données" }, items: { en: "PostgreSQL, MySQL, MongoDB, PL/SQL", fr: "PostgreSQL, MySQL, MongoDB, PL/SQL" } },
  { label: { en: "AI and machine learning", fr: "IA et machine learning" }, items: { en: "Generative AI, conversational agents, prompt engineering, AI workflows, scikit-learn", fr: "IA générative, agents conversationnels, prompt engineering, workflows IA, scikit-learn" } },
  { label: { en: "Tools and cloud", fr: "Outils et cloud" }, items: { en: "Git, GitHub, BPMN, Azure (basics), Databricks (basics)", fr: "Git, GitHub, BPMN, Azure (notions), Databricks (notions)" } },
];

export const education: { degree: Text; school: Text; period: string }[] = [
  {
    degree: { en: "Engineering degree in computer science, ERP and Business Intelligence", fr: "Diplôme d’ingénieur en informatique, ERP et Business Intelligence" },
    school: { en: "ESPRIT, Private Higher School of Engineering and Technology. Evening program, with honors.", fr: "ESPRIT, École Supérieure Privée d’Ingénierie et de Technologie. Cours du soir, mention Très Bien." },
    period: "2021–2025",
  },
  {
    degree: { en: "Bachelor’s degree in Business Intelligence", fr: "Licence appliquée en Business Intelligence" },
    school: { en: "Higher Institute of Management of Tunis", fr: "Institut Supérieur de Gestion de Tunis" },
    period: "2018–2021",
  },
];

export const certifications: { name: Text; issuer: string; year: string }[] = [
  { name: { en: "BPM and BPMN certification", fr: "Certification BPM et BPMN" }, issuer: "PMI / TenStep", year: "2023" },
];

export const languages: { name: Text; level: Text }[] = [
  { name: { en: "Arabic", fr: "Arabe" }, level: { en: "Native", fr: "Langue maternelle" } },
  { name: { en: "French", fr: "Français" }, level: { en: "B2", fr: "B2" } },
  { name: { en: "English", fr: "Anglais" }, level: { en: "B2", fr: "B2" } },
  { name: { en: "Spanish", fr: "Espagnol" }, level: { en: "Basic", fr: "Notions" } },
];

export const sections = {
  projects: { en: "Case studies", fr: "Études de cas" },
  experience: { en: "Experience", fr: "Expérience" },
  skills: { en: "Skills", fr: "Compétences" },
  education: { en: "Education", fr: "Formation" },
  certification: { en: "Certification", fr: "Certification" },
  languages: { en: "Languages", fr: "Langues" },
  contact: { en: "Let’s build something useful with data.", fr: "Construisons quelque chose d’utile avec la donnée." },
  contactText: {
    en: "Write to me about analytics engineering, data or BI work.",
    fr: "Écrivez-moi pour parler d’analytics engineering, de data ou de BI.",
  },
} satisfies Record<string, Text>;
