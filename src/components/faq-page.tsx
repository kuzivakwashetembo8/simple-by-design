import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, X } from "lucide-react";

import { useHubSettings } from "@/lib/hub-settings-context";

type FaqItem = { question: string; answer: string };
type RelatedPage = { to: "/workstations" | "/training" | "/business-support" | "/services"; label: string };

function relatedPage(question: string): RelatedPage {
  const value = question.toLowerCase();
  if (value.includes("workstation") || value.includes("rent")) return { to: "/workstations", label: "Explore workstation rental" };
  if (value.includes("course") || value.includes("qcto") || value.includes("training")) return { to: "/training", label: "Explore training" };
  if (value.includes("funding") || value.includes("business")) return { to: "/business-support", label: "Explore business support" };
  return { to: "/services", label: "Explore services" };
}

export function FaqPageContent({ page }: { page: { sectionTitle: string; sectionText: string } }) {
  const settings = useHubSettings();
  const [selected, setSelected] = useState<FaqItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selected]);

  const related = selected ? relatedPage(selected.question) : null;

  return (
    <main id="main-content" className="hub-faq-page">
      <section className="site-container section-space">
        <div className="hub-faq-heading">
          <p className="eyebrow">Frequently asked questions</p>
          <h1 className="display-title">{page.sectionTitle}</h1>
          <p>{page.sectionText}</p>
        </div>
        <div className="hub-faq-card-grid" aria-label="Frequently asked questions">
          {settings.faqs.map((item, index) => (
            <button
              type="button"
              key={item.question}
              className="hub-faq-card"
              onClick={() => setSelected(item)}
              aria-haspopup="dialog"
            >
              <span className="hub-faq-card-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="hub-faq-card-question">{item.question}</span>
              <span className="hub-faq-card-open"><ArrowUpRight aria-hidden="true" /></span>
            </button>
          ))}
        </div>
      </section>

      {selected && related ? (
        <div className="hub-faq-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelected(null);
        }}>
          <section className="hub-faq-modal" role="dialog" aria-modal="true" aria-labelledby="hub-faq-modal-title">
            <button type="button" className="hub-faq-modal-close" onClick={() => setSelected(null)} aria-label="Close answer">
              <X aria-hidden="true" />
            </button>
            <p className="eyebrow">The Hub · Answer</p>
            <h2 id="hub-faq-modal-title">{selected.question}</h2>
            <p className="hub-faq-modal-answer">{selected.answer}</p>
            <div className="hub-faq-modal-actions">
              <Link to="/contact" search={{ type: "general_contact" }} className="hub-hero-action hub-hero-action-primary">
                Contact the Hub <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link to={related.to} className="hub-hero-action hub-hero-action-secondary">
                {related.label} <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      ) : null}
    </main>
  );
}
