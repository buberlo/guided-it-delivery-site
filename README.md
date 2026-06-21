# Guided IT Delivery — Mock Website

A static-first marketing & product website for **Guided IT Delivery — Architecture &
Delivery Assurance**, built from the content briefs in the
[`buberlo/guided-it-delivery`](https://github.com/buberlo/guided-it-delivery) repository
(the `website/`, `blueprints/`, `docs/business/`, and `docs/legal/` folders).

The repo **is** the business: the operating manual, the product, the contract library,
the marketing plan, and the credibility layer. This site is the public front door that
covers everything the project intends — the category, the co-sourced Phase 0–5 delivery
model, the blueprint library, the proof layer (Git as credibility), pricing, FAQ, legal,
and the blog plan.

## Structure

```
Guided IT Site/
├── index.html                     # Landing page (hero, problem, model, Phase 0–5,
│                                  #   why-cheaper, blueprints, proof, pricing, FAQ, CTA)
├── assets/
│   ├── styles.css                 # Shared styles (blueprint-blue + green QA-gate motif)
│   ├── main.js                    # Mobile nav toggle (no framework)
│   └── og-cosourced-assurance.svg # Open Graph image placeholder
├── services/
│   ├── index.html                 # Blueprint library: standard structure, lifecycle, flywheel
│   ├── kubernetes-landing-zone/   # Flagship — full PACKAGE schema (Available)
│   ├── kubernetes-for-smb/        # Adoption program (Drafted)
│   ├── active-directory-modernization/
│   ├── microsoft-365-migration/
│   ├── backup-veeam/
│   ├── vmware-migration/          # Pilot pages
│   ├── windows-domain-hardening/
│   ├── monitoring-checkmk/
│   ├── ceph-cluster/
│   └── ai-infrastructure/
├── legal/
│   ├── impressum/                 # All four are drafts — needs-lawyer-review
│   ├── privacy/
│   ├── terms/
│   └── disclaimer/
└── blog/
    └── index.html                 # Four pillars, 15-article pipeline, voice guardrails
```

## Run it

No build step. Serve the directory with any static server, e.g.:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Source of truth

Every page mirrors the repository’s source documents and links back into them as the
proof layer:

- `website/landing-page.md`, `website/service-pages.md`, `website/legal-pages.md`,
  `website/seo-keywords.md`, `website/blog-plan.md` — page structure and copy.
- `blueprints/README.md` — blueprint library, lifecycle states, flywheel.
- `blueprints/*/README.md` — per-blueprint PACKAGE schema content.
- `docs/business/pricing-model.md` — indicative pricing (mirrored on the pricing teaser
  and every service page; labelled “indicative, pending business decision”).
- `docs/legal/*` — legal drafts (all `needs-lawyer-review`).

## Honesty guardrails (from the repo, enforced on every page)

1. The customer (or their local IT provider) executes; we assure. No “we manage / we run
   / we operate” language. The local provider is a partner, never a competitor.
2. No outcome guarantees. “Validated against agreed criteria”, “residual risk stated” —
   never “guaranteed”, “bulletproof”, “100% secure”.
3. Always show exclusions and the access posture (no production access by default).
4. Roadmap/Pilot/Drafted services are labelled as such — never implied available today.
5. Prices are labelled indicative, fixed per phase, SMB-realistic, pending business
   decision. Price is set by complexity/risk, not customer size.
6. Keep the small-business framing. “Enterprise-grade” describes quality, never the
   target customer.
7. All legal pages are drafts pending counsel review; the Impressum is the highest-priority
   launch gate.

## Notes

- Impressum link is highlighted in the footer on every page (German-resident operator).
- Single H1 per page, semantic headings, visible focus states, system font stack, no
  third-party JS, no tracking, no cookies.
- Contact form posts to a mailbox via the visitor’s email client (`mailto:`).
