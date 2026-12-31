# Visitor journey: from a post, a search or a referral to a conversation

Status: approved on 28 December 2026 ([#248](https://github.com/acc-x/accelerator-x-website/issues/248)).

## The one story

Start with the job that hurts. We build an AI system around it: your information, your method, your judgement, and lessons that make it stronger. Then the next one. No two businesses end up with the same set, and what is built belongs to the client.

## The paths

| Arrives from | Lands on | Next step | Gets in touch |
|---|---|---|---|
| LinkedIn post about systems | `/what-we-build/` | scroll story, then example jobs | example job link (message started for them), the form at the foot, or "Talk to us" in the header |
| Search for an article | the article | "see what we build" or "Talk to us" at its end | `/contact/` |
| Referral or direct | `/` | pick the job that sounds like theirs | the card's link, or the form on the page |
| Wants to learn it themselves | `/` coaching band, or Services | programme page | that page's own application |

Every page keeps "Talk to us" in the header at every width.

## What each page is for

- **Home:** recognise your own problem, see its picture, believe it, get in touch.
- **What we build:** understand a system, then a set of systems, then that yours differs.
- **How we work:** plan, build, strengthen; the guarantee; whether you are a fit.
- **Services:** the ways to buy, including coaching.
- **Contact:** one form, and what happens after it.

## Rules these pages follow

- A picture before the words, and one job at a time.
- The four part labels are fixed: "Your information", "Your method", "Your judgement", "Lessons make it stronger".
- Example jobs are examples. Never a product list, and never a claim that every business has the same systems.
- The person keeps the judgement: no suggestion that AI does the whole job.
- Offer facts come from `content/data/offerings.json` and the offer canon.

## To go live

Released on 28 December 2026. For the current state, see [website status](../website-status.md).

1. Founders approve the story, the plain stage names (offer canon v0.17) and the header order.
2. In `_templates/what-we-build.html`, change `noindex, follow` to `index, follow`.
3. Add `/what-we-build/` to the sitemap source and to `llms.txt`, then `npm run build`.
4. Reprint the brochure if the cohort page changed again (`npm run build:pdf`).
5. After deploy, send one test enquiry and one newsletter sign-up and confirm both arrive.
6. Check the link preview for `/what-we-build/` in LinkedIn's Post Inspector before posting.
