# SEO and measurement setup

## Keyword map

| Search intent | Canonical destination |
| --- | --- |
| Data analytics training in Nigeria | `/programs` and the published Data Analytics detail page |
| Data literacy for beginners | Published Data Literacy detail page and `/blog/learn-analytics-without-computer-science-degree` |
| Data science training in Nigeria | Published Data Science detail page |
| Healthcare analytics training | Published Healthcare Analytics detail page |
| Excel, SQL and Power BI for beginners | `/blog/excel-sql-power-bi-first` |
| Becoming a data analyst in Nigeria | `/blog/become-data-analyst-nigeria` |
| Online data learning in Nigeria | `/nigeria` |

Programme links use the current published database slugs. `/courses` and its named aliases permanently redirect to the existing programme URLs.

## Google Search Console

1. Add a Domain property for `symatechs.com` in Search Console.
2. Add the DNS TXT record supplied by Google at the domain DNS provider, then verify ownership.
3. Submit `https://symatechs.com/sitemap.xml` in the Sitemaps report.
4. Inspect the homepage, `/programs`, `/nigeria`, `/blog` and published programme URLs. Request indexing where appropriate.
5. Review Page indexing, Performance and Core Web Vitals regularly. Compare clicks, impressions, CTR, queries and landing pages over consistent periods.

## Analytics and Meta

The existing `NEXT_PUBLIC_GA_ID` enables GA4. Public catalogue and programme views emit discovery events when `gtag` is available. Check events in GA4 DebugView after deployment. Use consistent `utm_source`, `utm_medium` and `utm_campaign` values on campaign links. GA4 reports can compare acquisition channels and countries.

The Meta Pixel is loaded on marketing pages. Review Meta Events Manager, automatic event settings and consent requirements before running campaigns. Keep personal data and health information out of event parameters. Verify actual events after deployment.

Paid enrolment and revenue attribution require a verified purchase event and an agreed attribution design. These are not implemented by the public discovery events. Configure and validate them with the payment owner before using revenue reporting. Meta Conversions API requires separate configuration and is not enabled here.

## International expansion

`/africa` provides general planning guidance. Publish country-specific pages only after confirming programme availability, supported currencies, payment methods and support arrangements for each country. Add reciprocal hreflang only when equivalent regional pages exist. No local currency or payment availability has been assumed.

## Performance and editorial review

Measure LCP, INP and CLS with production field data in Search Console or a real-user monitoring tool. Targets are 2.5 seconds, 200 ms and 0.1 respectively. Review the five guides for editorial approval and update their dates when their content changes. Verify instructor profiles, student permissions, refund policies and local payment details before publishing additional trust content.
