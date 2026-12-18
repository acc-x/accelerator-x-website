---
title: "Anything you have explained to AI twice is a job worth saving"
published: "2027-01-07"
author: "Andy Carroll"
format: "article"
tags: ["Capability", "Frameworks", "Workflows"]
excerpt: "The same request typed slightly differently each week gives a slightly different result each week. The expensive part of using AI is deciding the same things again. Save the method once, and fix the method when it goes wrong."
slug: "anything-you-explain-to-ai-twice-is-a-job-to-save"
bluf: "If you have explained the same job to an AI assistant twice, stop retyping it and save the method: what goes in, what comes out, how to get from one to the other, an example of good, and a check against the source. When the result is wrong, change the method rather than the output, and every later run improves."
lead_magnet_cta: "Want a straight answer on where your organisation actually stands with AI? Our free readiness scorecard takes five minutes and gives you a personalised result, not a sales pitch."
next_article_url: "/insights/articles/before-you-build-anything-get-the-plan-torn-apart.html"
next_article_title: "Before You Build Anything, Get the Plan Torn Apart"
---

## Why does the same AI request give such different results?

In a recent session of our current bootcamp cohort, everyone in the room ran the same request on the same set of made-up meeting notes: turn these into a clear write-up. Same notes, same words, same tool. What came back varied a lot. Some people got tidy bullet points, some got tables, and the actions and owners came out differently from screen to screen.

Nobody had done anything wrong. The request left most of the decisions to the assistant, so it made them afresh for each person. It was a more convincing demonstration than any slide we could have shown, because the same thing happens to every leader using AI on their own. It is just spread across weeks instead of across a room.

On Monday you type a careful paragraph about the weekly update. The following Monday you are busier and type two lines. The week after, you paste last week's version and say "same again". Three requests, three slightly different results, three different sets of fixes.

The expensive part of using AI is not the typing. It is deciding the same things again: what goes in, what order, how long, what to leave out, what to check. Every time you leave those decisions to the moment, you pay for them again, and you get a slightly different answer.

## What should you do instead?

Notice the second time you explain a job, and save the method rather than typing it a third time.

A saved method is a short, written-down way of doing one recurring job, which the assistant follows every time you ask for that job. Claude calls these skills. In ChatGPT the nearest equivalent is a custom GPT. Whatever your tool calls it, the idea is the same: the decisions you keep making in your head get made once, on paper, and stay made.

It does not need any technical skill. If you can brief a capable new member of staff, you can write one.

## What does one look like?

Here is an illustrative example for a weekly team update. The business is made up; the point is the level of detail, which is less than most people expect.

> **Monday team update.** Each Monday I give you last week's sales and delivery numbers and a few lines of rough notes. Turn them into an update I can send to my senior team.
> Start with what changed most since last week and why it matters. Then the numbers, as a short table against the previous week. Then anything I need the team to decide, each as a question with a name next to it. Finish with the two or three things that matter most this week.
> Keep it to one screen. Write the way I talk to my team: direct, no jargon, no cheerleading.
> Never make up a figure. If a number is missing, write [missing] and tell me.
> Before you hand it over, check every number and name against what I gave you, and list anything you could not match.
> Here is one I wrote myself last month, so you can see what good looks like: [paste a past update, with anything sensitive removed].

Two parts of that do most of the work. The past example shows your standard far better than any description of "short and clear" can. And the final check is what stops a fluent, confident draft from going out with a figure or a name quietly wrong.

We hold ourselves to the same rule at a larger scale. When we run our own business on a fleet of AI agents, every packaged task we ship to it carries its own test set, which we wrote about in [how do you know a cheaper AI model is still good enough](/insights/articles/how-do-you-know-a-cheaper-ai-model-is-still-good-enough.html). Yours is the personal-sized version: one real example of good, and a check against the source before anything leaves.

## What happens when it gets something wrong?

Fix the method, not the output. If the update comes back with the decisions buried at the bottom, do not just move them and send it. Change the method so they come first, then run it again.

Patching the output fixes this week. Patching the method fixes every week after it. Over a month or two, the difference shows up in how often you reach for the red pen.

<figure>
<svg viewBox="0 0 760 360" width="100%" role="img" aria-label="Stylised line chart over six weeks showing how many hand-edits you make per week. Patching the output keeps the line flat: you make the same fixes every week. Fixing the method makes one change in week two, after which the number of hand-edits per week falls steadily.">
  <text x="20" y="24" font-size="13" font-weight="600" letter-spacing="2" fill="#64748B">WHERE THE HAND-EDITS GO</text>
  <rect x="20" y="32" width="32" height="3" fill="#E93F8E"/>
  <text x="620" y="24" text-anchor="end" font-size="13" fill="#64748B">stylised, not measured data</text>
  <line x1="70" y1="100" x2="700" y2="100" stroke="#E2E8F0" stroke-width="1"/>
  <line x1="70" y1="170" x2="700" y2="170" stroke="#E2E8F0" stroke-width="1"/>
  <line x1="70" y1="240" x2="700" y2="240" stroke="#E2E8F0" stroke-width="1"/>
  <line x1="70" y1="60" x2="70" y2="300" stroke="#E2E8F0" stroke-width="2"/>
  <line x1="70" y1="300" x2="700" y2="300" stroke="#E2E8F0" stroke-width="2"/>
  <line x1="202" y1="76" x2="202" y2="300" stroke="#088ABF" stroke-width="1.5" stroke-dasharray="3 4"/>
  <text x="202" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#088ABF">METHOD FIXED, ONCE</text>
  <path d="M 90 130 L 202 126 L 314 133 L 426 128 L 538 132 L 650 129" fill="none" stroke="#E93F8E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="650" cy="129" r="4.5" fill="#E93F8E"/>
  <text x="214" y="112" font-size="13" font-weight="600" fill="#E93F8E">patch the output: the same fixes, every week</text>
  <path d="M 90 130 L 202 172 L 314 214 L 426 244 L 538 264 L 650 272" fill="none" stroke="#088ABF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="650" cy="272" r="4.5" fill="#088ABF"/>
  <text x="214" y="290" font-size="13" font-weight="600" fill="#088ABF">fix the method: the fix sticks</text>
  <text x="90" y="324" text-anchor="middle" font-size="13" fill="#64748B">week 1</text>
  <text x="202" y="324" text-anchor="middle" font-size="13" fill="#64748B">week 2</text>
  <text x="314" y="324" text-anchor="middle" font-size="13" fill="#64748B">week 3</text>
  <text x="426" y="324" text-anchor="middle" font-size="13" fill="#64748B">week 4</text>
  <text x="538" y="324" text-anchor="middle" font-size="13" fill="#64748B">week 5</text>
  <text x="650" y="324" text-anchor="middle" font-size="13" fill="#64748B">week 6</text>
  <text x="-180" y="30" transform="rotate(-90)" text-anchor="middle" font-size="13" fill="#64748B">hand-edits per week</text>
  <text x="380" y="350" text-anchor="middle" font-size="14" font-weight="600" fill="#1B2A4A">Patching fixes this week. Fixing the method fixes every week after it.</text>
</svg>
<figcaption>Two ways to deal with a recurring job that comes back slightly wrong. Patching the output means making the same fixes every week. Fixing the method means making the change once, in the saved method, so it stays made. Stylised shapes, not measured data.</figcaption>
</figure>

It is the same principle we wrote about in [before you build anything, get the plan torn apart](/insights/articles/before-you-build-anything-get-the-plan-torn-apart.html): fix the system that produced the result, not just the result.

A saved method also gets a little better every time you correct it, and because it is written down it can be handed to a colleague. That is how the same people end up getting through considerably more, rather than the same work being done with fewer of them: a job done the same way across the team, instead of five different ways.

## How do you choose the first one?

Pick something boring that comes round every week and has an obvious finished product. Ambition can wait. You want a method you will run often enough to improve quickly, and you want it to draft only: the assistant prepares, you check and send.

## What can you do this week?

1. **Write down three things** you have explained to AI, or to a person, more than once this month.
2. **Pick the one you do most often** and write its method in the shape above, including a real past example with anything sensitive taken out.
3. **Run it twice on real material** before Friday. Each time something is wrong, change the method, then run it again.

Building, testing and improving methods like this on your own work is week three of our eight-week [Open Cohort AI Bootcamp for Business Leaders](/what-we-do/leadership-cohort/), alongside a small group of non-competing peers.

Decide it once. Then let it stay decided.
