# Website status: what is live, what changed and why

**As of 30 December 2026.** Read this before answering "where are we with the website?". Then check `git log origin/main` and the open pull requests for anything newer, and say so if there is.

## Before building further

Check with Andy before building further on the 28 December journey.

## What is live

The visitor journey released on 28 December 2026 (commit `293da26`, [PR 249](https://github.com/acc-x/accelerator-x-website/pull/249)).

| Page | What changed |
|---|---|
| Home | Asks "which of these sounds like your week?" and shows a system card for each answer. The stock photo carousel and star ratings are gone. |
| What we build (`/what-we-build/`) | New page: a four-step scroll story, example jobs, how the work runs and a short form. Open to search engines. |
| Every page | "Talk to us" stays in the header. |
| Services, How we work, Contact | Plainer wording. Contact says what happens after you send. |
| Navigation and Insights | The assessment link moved from the top navigation to the footer. The newsletter form on Insights now works. |
| Public wording | "Roadmap" and "build cycles" replace phase numbers (offer canon v0.17). |
| Measurement (not visible) | Records where visitors and enquiries come from, with no cookies ([PR 251](https://github.com/acc-x/accelerator-x-website/pull/251)). |

## Why it changed

Andy asked on 25 December for the website to tell one coherent story, show it in pictures and make getting in touch very simple. The problem statement ([issue #248](https://github.com/acc-x/accelerator-x-website/issues/248)): a visitor had to read a lot before knowing what Accelerator X does, no page showed what gets built, and getting in touch was several screens away. Claude built it that night, and it was released on a founder's approval on 28 December.

The design reasoning is in [the visitor journey document](marketing/visitor-journey-2026-12-25.md).

## Earlier changes in December

| Date | Change | Why |
|---|---|---|
| 24 Dec | Phase 0 guarantee stated in plain words ([PR 247](https://github.com/acc-x/accelerator-x-website/pull/247)) | Andy's ruling: marketing pages do not carry contract terms. |
| 24 Dec | Phase 0 includes setting up the client's AI tools ([PR 245](https://github.com/acc-x/accelerator-x-website/pull/245)) | Founder ruling: the canon, website and proposals describe the same Phase 0. |
| 14 Dec | Unused fonts removed ([PR 243](https://github.com/acc-x/accelerator-x-website/pull/243)) | Housekeeping. |
| 7 Dec | Guarantee, Phase 0 length and coaching prices made consistent ([PR 241](https://github.com/acc-x/accelerator-x-website/pull/241)) | Pages contradicted each other. |

## Not live

| Item | State |
|---|---|
| Six insight articles, 020 to 025 ([PR 253](https://github.com/acc-x/accelerator-x-website/pull/253), [issue #252](https://github.com/acc-x/accelerator-x-website/issues/252)) | Draft, not merged. |
| US landing page ([PR 242](https://github.com/acc-x/accelerator-x-website/pull/242)) | Open since 10 December, not merged. |

## Open

[Issue #248](https://github.com/acc-x/accelerator-x-website/issues/248) stays open for the post-release checks. Other work is in the repo's issues and pull requests.

## Comparing with, or going back to, the old site

The last version before the rebuild is commit `895101f`. To look at it locally:

```bash
git worktree add /tmp/site-before-rebuild 895101f
```

Do not revert `293da26` wholesale. The same commit carries the measurement changes and fixes to the newsletter form, the phone layout and the privacy wording. Treat a rollback as its own decision and pull request.

## Keeping this file true

Update it in the same pull request as any change to what visitors see, or to the direction.
