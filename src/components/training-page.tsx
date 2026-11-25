import { ArrowUpRight, BookOpen, BriefcaseBusiness, GraduationCap, Scissors } from "lucide-react";

const resources = [
  {
    category: "Hair & beauty qualifications",
    title: "Services SETA · Personal Care",
    description: "Explore registered hairdressing, beauty therapy, nail technology and salon-management learning pathways, including specialist hair-care routes.",
    href: "https://www.servicesseta.org.za/personal-care/",
    icon: Scissors,
  },
  {
    category: "Provider verification",
    title: "Services SETA · Accredited skills providers",
    description: "Search for skills development providers accredited to deliver Services SETA qualifications before you enrol.",
    href: "https://www.serviceseta.org.za/learners/",
    icon: BookOpen,
  },
  {
    category: "Qualification research",
    title: "SAQA · Check qualifications and providers",
    description: "Understand how to verify the specific qualification, its SAQA ID and the provider authorised to offer it.",
    href: "https://saqa.org.za/frequently-asked-questions/",
    icon: GraduationCap,
  },
  {
    category: "Diploma & advanced study",
    title: "CPUT · Somatology",
    description: "Review the Diploma and Advanced Diploma in Somatology, with academic and practical study in skin, body, wellness and related therapies.",
    href: "https://www.cput.ac.za/faculties/fhws/departments/wellness-sciences",
    icon: GraduationCap,
  },
  {
    category: "Starting a beauty business",
    title: "South African Government · Starting a business",
    description: "A starting point for business planning, registration and finding small-enterprise support through Seda.",
    href: "https://www.gov.za/issues/starting-your-own-business",
    icon: BriefcaseBusiness,
  },
  {
    category: "Business finance & compliance",
    title: "SARS · Starting a business and tax",
    description: "Learn about business structures and the tax responsibilities that may apply when you start trading.",
    href: "https://www.sars.gov.za/businesses-and-employers/small-businesses-taxpayers/starting-a-business-and-tax/",
    icon: BriefcaseBusiness,
  },
];

export function TrainingPageContent() {
  return (
    <main id="main-content" className="hub-training-page">
      <section className="site-container section-space">
        <div className="hub-training-heading">
          <p className="eyebrow">Training & skills development</p>
          <h1 className="display-title">Build your beauty skills. Build your future.</h1>
          <p>Start with the fundamentals, develop specialist technique and learn what it takes to run a professional beauty business.</p>
        </div>

        <div className="hub-training-video-section">
          <div className="hub-training-video-copy">
            <p className="eyebrow">Start here</p>
            <h2>Basics in beauty</h2>
            <p>Watch an introductory beauty-learning search playlist, then use the learning pathways below to plan your next step.</p>
          </div>
          <div className="hub-training-video-frame">
            <iframe
              src="https://www.youtube.com/embed?listType=search&list=basics%20in%20beauty%20course"
              title="Basics in beauty course videos on YouTube"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>

        <section className="hub-training-resources" aria-labelledby="hub-training-resources-title">
          <div className="hub-training-resources-heading">
            <p className="eyebrow">Learning pathways & useful resources</p>
            <h2 id="hub-training-resources-title">From foundations to specialist practice</h2>
            <p>Use these official resources to compare courses, coursework and further study. Check current entry requirements, provider approval, fees and programme status directly with each institution.</p>
          </div>
          <div className="hub-training-resource-grid">
            {resources.map((resource) => {
              const Icon = resource.icon;
              return (
                <a className="hub-training-resource-card" href={resource.href} target="_blank" rel="noreferrer" key={resource.title}>
                  <span className="hub-training-resource-icon"><Icon aria-hidden="true" /></span>
                  <span className="hub-training-resource-category">{resource.category}</span>
                  <span className="hub-training-resource-title">{resource.title}</span>
                  <span className="hub-training-resource-description">{resource.description}</span>
                  <span className="hub-training-resource-link">Open resource <ArrowUpRight aria-hidden="true" /></span>
                </a>
              );
            })}
          </div>
        </section>

        <section className="hub-training-coursework" aria-labelledby="hub-training-coursework-title">
          <p className="eyebrow">What to study</p>
          <h2 id="hub-training-coursework-title">Build a strong technical foundation</h2>
          <div className="hub-training-coursework-grid">
            <article><h3>Hair & scalp care</h3><p>Hair and scalp analysis, texture, cleansing, conditioning, protective styling, cutting, colouring principles and product knowledge.</p></article>
            <article><h3>Beauty therapy</h3><p>Skin science, facial and body treatments, nail technology, make-up, client consultation and safe product use.</p></article>
            <article><h3>Professional practice</h3><p>Hygiene, infection prevention, contraindications, client records, customer care and professional ethics.</p></article>
            <article><h3>Salon enterprise</h3><p>Pricing, stock control, bookkeeping, marketing, business planning, compliance and client retention.</p></article>
          </div>
        </section>

        <aside className="hub-training-accreditation">
          <h2>Verify before you enrol</h2>
          <p>Not every short course or workshop leads to a registered qualification. Ask for the provider’s current accreditation and the SAQA ID or QCTO qualification details for the exact programme. The Hub is pursuing QCTO accreditation; it has not yet been obtained.</p>
          <a href="https://www.qcto.org.za/phone/for-learners.html" target="_blank" rel="noreferrer">QCTO guidance for learners <ArrowUpRight aria-hidden="true" /></a>
        </aside>
      </section>
    </main>
  );
}
