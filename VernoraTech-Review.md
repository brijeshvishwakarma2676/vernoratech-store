# VernoraTech website and code review

23 December 2026 · React 19, Vite 7 and Tailwind CSS 4

## Launch decisions

1. **Confirm pricing before publishing.** The original catalogue labels its prices as drafts. All 21 prices remain unchanged, from ₹14,999 to ₹99,999. Set any unconfirmed amount to null to display “Ask for price”.
2. **Choose the email delivery method.** The uploaded archive contained no EmailJS configuration. The site now opens an email draft by default. To send directly, set the three public values described in README.md and verify receipt in your inbox. Restrict the service to your deployment origins and check provider usage limits. A client-side form alone cannot enforce a sending quota.
3. **Check the public contact address and external demos.** The original personal Gmail address and WhatsApp number remain public. Nineteen entries link to external sites. Their availability and content were not verified. Artsify Gallery and PointNest Email System have no live URL and intentionally show no live link.

## Findings and changes

| Area | Finding | Delivered change |
| --- | --- | --- |
| Homepage | The original business picker doubled as the headline. The site’s purpose depended on visitors noticing it. | A fixed headline, gallery link and quote action appear alongside a business picker and previous/next controls. The displayed project determines the quote selection. |
| Navigation | The brand disappeared at some widths. Large category lists required horizontal scrolling. | A compact menu retains the brand, supports Escape and has a skip link. Phones get a business dropdown. Larger screens keep category buttons. |
| Catalogue | Reset was available only for empty results. Sort input could select inherited object properties. | Reset is available whenever a filter is active. Only defined sort keys are accepted. Query parameters remain shareable. |
| Detail | Side-by-side screenshots became too small on phones. Desktop visitors had to scroll past a large image for price and actions. | Separate desktop and mobile views for the 13 projects with both assets. Price and actions sit beside the desktop gallery on wide screens. |
| Enquiry | Missing configuration led to a failed request. The selected contact image could become stale after changing the dropdown. | Explicit email-app fallback, request timeout where supported, blocked repeat submissions while sending, updated input limits and removal of the stale image. |
| Accessibility | The catalogue skipped a heading level and the document could contain duplicate titles. | Added a results heading, one route title and reduced-motion styling. Tested the four main page types with axe in Chromium. |
| Maintenance | No automated checks for new designs or screenshots. | Node tests cover local files, slugs, business options, HTTPS link format, price fallback and WhatsApp encoding. |

## Production build measurements

| Local test | Original | Redesigned | Reduction |
| --- | ---: | ---: | ---: |
| Homepage resources at 390 × 930 | 879,716 B | 435,098 B | 50.5% |
| Homepage resources at 1440 × 930 | 879,716 B | 460,312 B | 47.7% |
| Initial JavaScript | 279,433 B | about 253,970 B | 9.1% |

Both production builds ran on a local static server without HTTP compression. Each measurement used a fresh Chromium context at device pixel ratio 1. Resource totals sum Resource Timing encodedBodySize after network idle, excluding the HTML document. These figures measure bytes, not load time. High-density devices may request larger variants. No production Core Web Vitals or Lighthouse score was measured.

The build generates 55 smaller WebP variants from the supplied originals. This adds build work and output files but lets the browser pick a suitable resolution. Contact and design details load separately, so the homepage avoids the form library. DM Sans replaces the original wider variable font. The plum and gold identity remains, with lavender accents.

## Verification and remaining risks

- Lint, production build and three Node tests passed. All 21 detail routes loaded and all 13 phone previews decoded.
- Checked the homepage, catalogue, gym detail and contact page at 320, 360, 390, 768, 900, 1024 and 1440 CSS pixels. No horizontal document overflow was detected. Automated desktop axe scans reported zero violations on those four samples. This does not certify accessibility.
- Exercised the project selector, prefilled quote, mobile menu, search, sort selection, reset, detail anchor, required fields and WhatsApp draft URL. Simulated an EmailJS failure followed by success. No live messages were sent.
- Before releasing, check a real iPhone and Android phone, especially keyboard behaviour and app handoffs. Confirm that the deployed host serves deep links and that a real enquiry arrives.
- The project remains a client-rendered SPA. The initial HTML has a shared description and unknown paths redirect to the catalogue. If individual projects need distinct social previews and indexable HTML, prerender the routes and configure real HTTP 404 responses on the chosen host.
