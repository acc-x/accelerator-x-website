---
title: "Give AI a dull job first"
published: "2026-10-29"
author: "Andy Carroll"
format: "article"
tags: ["Strategy", "Leadership", "Operations"]
excerpt: "Start with a job where AI reads and checks, and where you'd spot a mistake quickly. Here's how we sort jobs in our own business."
slug: "which-job-should-you-give-ai-first"
bluf: "Give AI a first job where it reads, checks or prepares, and where you would notice quickly if it got something wrong. Leave anything that changes your records or reaches a customer until that first job has earned some trust."
lead_magnet_cta: "Want a straight answer on where your organisation actually stands with AI? Our free AI Readiness Assessment takes about 10 minutes and gives you a personalised report."
next_article_url: "/insights/articles/why-ai-pilots-die-in-the-gap.html"
next_article_title: "Why AI Pilots Die in the Gap Between the Demo and Tuesday Morning"
---

The tempting first project is one people can see: a chatbot on the website, or sales emails that write and send themselves. I'd avoid both. When either goes wrong, a customer is the one who finds out, and the goodwill the project had inside the business tends to go with it.

## What should AI do first in a business?

Pick a job where the assistant reads something you already have and tells you what it found, such as which enquiries are still waiting for a reply, or where an invoice differs from the order behind it. If it gets that wrong, nothing outside the business has changed.

You also find out how it copes with your material, abbreviations and half-finished spreadsheets included. A vendor's demo won't show you that.

## The line we draw between noticing and creating

We run a set of AI agents that do parts of our own operations. When we built the one that looks after finance, the first design asked one of us to approve every change, and applied the same rule to every other agent. I caught that while it was still being built. We'd have been pinged every time an agent wanted to update a record, and anyone who approves things all day soon stops reading them.

The rule that replaced it asks whether an agent is noticing something that is already true, or creating something new. Reading the accounts, matching them against our own records and telling us about a gap is noticing, and our rule lets an agent do that unprompted. Raising an invoice creates something new, so a person approves it. That holds even though an invoice can be corrected afterwards, because a wrong number in the books can travel into tax returns and management reports before anyone sees it.

Sending is stricter again: none of our agents sends anything outside the business unless a person has approved it.

For a first project I'd be more cautious than we are now.

<figure>
<svg viewBox="0 0 480 530" width="100%" style="max-width:540px;display:block;margin:0 auto;" role="img" aria-label="Four kinds of job, stacked. Notice: read, match and flag, for example listing enquiries with no reply. This is where to start. Prepare: draft a reply or a report for a person to check. Below a dashed line, a person approves. Record: create or change something the business relies on, for example raising an invoice. Send: anything a customer or supplier receives.">
<rect width="480" height="530" fill="#FFFFFF"/>
<g font-family="'DM Sans','Inter',system-ui,sans-serif">
<text x="10" y="24" font-size="14" font-weight="700" letter-spacing="2" fill="#64748B">FOUR KINDS OF JOB</text>
<rect x="10" y="34" width="32" height="3" fill="#E93F8E"/>
<rect x="10" y="54" width="460" height="94" rx="10" fill="#1B2A4A"/>
<text x="30" y="86" font-size="19" font-weight="700" fill="#FFFFFF">1 &#183; Notice</text>
<text x="450" y="86" text-anchor="end" font-size="14" font-weight="700" fill="#FFFFFF">START HERE</text>
<text x="30" y="111" font-size="15" fill="#FFFFFF">Read, match and flag.</text>
<text x="30" y="133" font-size="15" fill="#FFFFFF">"These enquiries have had no reply."</text>
<rect x="10" y="160" width="460" height="94" rx="10" fill="#F0F9FF" stroke="#088ABF" stroke-width="1.5"/>
<text x="30" y="192" font-size="19" font-weight="700" fill="#1B2A4A">2 &#183; Prepare</text>
<text x="30" y="217" font-size="15" fill="#475569">Draft a reply or a report that you check.</text>
<text x="30" y="239" font-size="15" fill="#475569">"Here is what I would say back."</text>
<line x1="10" y1="279" x2="470" y2="279" stroke="#E93F8E" stroke-width="2" stroke-dasharray="6 6"/>
<rect x="78" y="265" width="324" height="28" rx="14" fill="#FFFFFF" stroke="#E93F8E" stroke-width="1.5"/>
<text x="240" y="284" text-anchor="middle" font-size="14" font-weight="700" fill="#1B2A4A">A person approves from here down</text>
<rect x="10" y="304" width="460" height="94" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
<text x="30" y="336" font-size="19" font-weight="700" fill="#1B2A4A">3 &#183; Record</text>
<text x="30" y="361" font-size="15" fill="#475569">Change something the business relies on.</text>
<text x="30" y="383" font-size="15" fill="#475569">"I have raised the invoice."</text>
<rect x="10" y="410" width="460" height="94" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
<text x="30" y="442" font-size="19" font-weight="700" fill="#1B2A4A">4 &#183; Send</text>
<text x="30" y="467" font-size="15" fill="#475569">Anything a customer or supplier receives.</text>
<text x="30" y="489" font-size="15" fill="#475569">"I have replied to them."</text>
</g>
</svg>
<figcaption>A starting boundary for a first AI project. Jobs can move above the line later, as they earn it.</figcaption>
</figure>

## How would you find out if it were wrong?

Ask this about any job before you hand it over. If the honest answer is that a customer would tell you, choose another job. If you would see the mistake while reading the output against something you trust, you have a candidate.

A job that quietly stops is harder to catch than one that gets something wrong. In September 2026 the feed carrying our call recordings into our agents' shared memory stopped working. We found out in October, more than five weeks later, during an audit. No alert had fired. We were only recording the calls that arrived, so a missing one left nothing behind to look wrong.

We've reconnected it since. For any job that runs on its own, write down what a normal week looks like, roughly how many items should arrive and from where, and have someone compare.

## When should you let it act without asking?

Later than you'll want to, and one job at a time. Our written bar for our agents is at least twenty decisions with no rejection and no correction, spread over at least a fortnight, with five or more of them unusual cases. Approving twelve routine items in one click counts as a single decision.

One of us also has to sign off the change. Anything that writes to our financial records does not move on a count, however long the clean run.

A smaller business can use smaller numbers. Keep the requirement for unusual cases, though. A long run of easy approvals tells you very little about what happens on the day something odd arrives.

## Pick yours

1. Write down five jobs that come round every week and involve reading something.
2. Cross out any where a mistake would reach a customer or supplier before you saw it.
3. From what is left, pick the one you could check by hand without resenting it.
4. Let the assistant report or draft only. For the first fortnight, check every result against the source, including a few things it did not flag.

Look at what it left out as carefully as what it found. A list of five unanswered enquiries can be entirely correct and still be missing the sixth.

If unanswered enquiries are your choice, this is enough to start with:

<div class="bg-surface-2 border-l-4 border-primary rounded-r-xl p-6 lg:p-8" style="margin:2rem 0;">
<p class="ax-kicker ax-kicker--accent" style="margin:0 0 0.75rem;">Copy this prompt</p>
<p class="font-mono text-navy leading-relaxed" style="margin:0;">Go through the enquiries in this folder received since [date]. List each one where you can find no reply, with the sender, the date and the file it came from. Put the ones you are unsure about in a separate list and say why. Tell me anything you could not open. Do not write to anyone or change any file.</p>
</div>

That final line is only an instruction, and instructions can be missed. For a firm boundary, give the assistant access that can only read.

If you'd like help choosing, [get in touch](/contact/).
