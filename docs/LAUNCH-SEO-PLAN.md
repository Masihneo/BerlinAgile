# BerlinAgile launch & SEO plan

## Product direction
Replace the previous language-learning positioning with a dedicated English-first agile assessment and research platform. The previous material is recoverable through Git history, but removed from public routes in this branch. Legal notice and privacy pages remain in German. Use CSS 3D geometry with pointer parallax and reduced-motion support; no remote rendering library or paid API.

## Information architecture
- Homepage: free agile team assessments / research
- Assessment hub: five assessments, 68 original questions, results by dimension
- Research hub: methodology and five guides; each guide links to the relevant assessment and vice versa
- About, legal notice, privacy, 404
- Sitemap includes 16 indexable canonical URLs; retired unrelated paths return 404 rather than redirecting to the home page.
- Existing research.html redirects to the replacement research hub. index.html redirects to the home URL.

## Launch gate
1. Resolve the Vercel deployment BLOCKED status. Manual Git-source preview returned the same status, and no build events were returned for the original blocked deployment. The verified Vercel domain is attached to the intended project, but the live site and domain response have not been independently confirmed. Do not claim a cause without dashboard diagnostics.
2. Review the existing legal notice address, tax status and hosting/privacy details (the old policy listed a different provider). Confirm contractual hosting data and retention before production.
3. Preview the actual build, test mobile 360/390px and desktop 1440px, check keyboard and reduced motion, run all five assessments, print results, verify 404/redirects and asset delivery.
4. Lighthouse mobile: target 90+ Performance and 95+ SEO/Accessibility, not measured scores. Core Web Vitals field targets: LCP <=2.5s, INP <=200ms, CLS <=0.1 at p75.
5. Merge/release only after preview review. Check canonical public URLs, sitemap and robots after publishing.

## SEO sprint
| Period | Work | Evidence of completion |
|---|---|---|
| Week 1 | Verify domain in Search Console, submit sitemap, inspect homepage and five assessment URLs | Crawl/indexing status recorded |
| Week 2 | Refine unique titles and descriptions from search impressions, confirm mobile performance and server response codes | Search Console and Lighthouse baseline |
| Weeks 3–4 | Publish additional practical guides for retrospectives, team health checks, agile maturity and autonomy; link each to a relevant assessment | Original useful content, working links |
| Weeks 5–8 | Outreach to agile practitioners, university researchers and relevant communities; invite feedback and earned links | Genuine referrals and feedback, not link schemes |
| Weeks 9–12 | Improve pages with impressions but low clicks; analyze conversion to assessment starts/completions only with a reviewed privacy-respecting measurement plan | Organic clicks, queries, indexed pages and performance trends |

Keyword targets are hypotheses: free agile maturity assessment, psychological safety test, Scrum team assessment, psychosocial safety climate questionnaire, team collaboration assessment. Validate search demand and intent with Search Console / keyword tools rather than claiming search volume. Consider German translations at a later stage only if the product owner wants them (not the retired language coaching).

## Scoring and research
Each item is scored 1–5. Dimension score = (mean - 1) * 25. Overall score weights questions equally. Lowest dimension yields a practical experiment; the next-lowest can inform the next cycle. A maximum score is treated as a reason to keep observing rather than a scientifically proven optimum. No normative cutoffs, clinical claims, employee rankings or official instrument claims. Test scenarios: all 1 -> 0; all 5 -> 100; mixed 1/5/3 -> 50; two 5 and three 1 -> 40. Browser answers are not transmitted by the assessment script.

## References
- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/appearance/core-web-vitals
- https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
- https://vercel.com/docs/git
- Research DOIs are linked on each assessment and guide.
