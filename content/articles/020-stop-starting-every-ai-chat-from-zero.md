---
title: "Stop starting every AI chat from zero"
published: "2026-11-19"
author: "Andy Carroll"
format: "article"
tags: ["Capability", "Workflows", "Leadership"]
excerpt: "If every AI chat begins with you explaining who you are and what you need, write that down once. It takes about thirty minutes, and after that the prompt only has to carry what's new today."
slug: "stop-starting-every-ai-chat-from-zero"
bluf: "If AI output keeps needing rework, look at what it has to start from. Say who you are once in your settings, give each recurring job a folder with a short rules file, and let the prompt carry only what is new today."
lead_magnet_cta: "Want a straight answer on where your organisation actually stands with AI? Our free AI Readiness Assessment takes about 10 minutes and gives you a personalised report."
next_article_url: "/insights/articles/why-ai-pilots-die-in-the-gap.html"
next_article_title: "Why AI Pilots Die in the Gap Between the Demo and Tuesday Morning"
---

## Why does AI output still need so much rework?

When our autumn bootcamp cohort started, the senior leaders taking part named two frustrations: the output needed reworking, and the assistant didn't understand their context.

Usually those are one problem. You open a chat, explain who you are and what is going on, ask for the thing, get something generic back, explain what you meant and close the window. Next week you explain it all again.

Memory features now carry some of this over from one chat to the next. It's still worth writing down whatever has to be right every time, somewhere you can read it and change it.

## What does the same request look like set up properly?

Take board prep.

From a standing start, the request has to carry everything. You're the MD of a sixty-person firm, the board meets on Thursday, the papers are attached, and you want one page, decisions first, plain English, no invented figures. That's a paragraph of background before you've asked for anything, and you'll type it again next month.

With the background already saved, the request can be one line: *prepare me for Thursday's board.*

<figure>
<svg viewBox="0 0 760 284" width="100%" role="img" aria-label="Side by side comparison of the same request set up two ways. On the left, starting from zero: the prompt has to carry who you are, the situation, the format and the rules, so it runs to several lines and is typed again every time. On the right, set up once: who you are is saved in your settings, this job's rules live in a file in its folder, and the prompt is a single line carrying only what is new today.">
<rect x="0" y="0" width="760" height="284" fill="#FFFFFF"/>
<g font-family="'DM Sans','Inter',system-ui,sans-serif">
  <text x="20" y="24" font-size="13" font-weight="600" letter-spacing="2" fill="#64748B">ONE REQUEST, TWO SETUPS</text>
  <rect x="20" y="32" width="32" height="3" fill="#E93F8E"/>
  <rect x="20" y="56" width="350" height="214" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="36" y="88" font-size="16" font-weight="700" fill="#1B2A4A">Starting from zero</text>
  <text x="36" y="108" font-size="13" fill="#475569">every chat carries everything</text>
  <rect x="36" y="122" width="318" height="106" rx="6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1"/>
  <rect x="37" y="128" width="3" height="94" fill="#E93F8E"/>
  <text x="52" y="146" font-size="13" fill="#475569">I'm MD of a 60-person firm. The board</text>
  <text x="52" y="164" font-size="13" fill="#475569">meets Thursday and the papers are</text>
  <text x="52" y="182" font-size="13" fill="#475569">attached. One page, decisions first,</text>
  <text x="52" y="200" font-size="13" fill="#475569">plain English, no invented figures.</text>
  <text x="52" y="218" font-size="13" font-weight="700" fill="#1B2A4A">Now prepare me for it.</text>
  <text x="36" y="254" font-size="13" font-style="italic" fill="#64748B">typed again every time</text>
  <rect x="390" y="56" width="350" height="214" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="406" y="88" font-size="16" font-weight="700" fill="#1B2A4A">Set up once</text>
  <text x="406" y="108" font-size="13" fill="#475569">the background is already saved</text>
  <rect x="406" y="122" width="318" height="30" rx="5" fill="#F0F9FF" stroke="#E2E8F0" stroke-width="1"/>
  <text x="418" y="142" font-size="13" fill="#1B2A4A">Who you are &#183; saved in your settings</text>
  <rect x="406" y="160" width="318" height="30" rx="5" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1"/>
  <text x="418" y="180" font-size="13" fill="#1B2A4A">This job &#183; a rules file in its folder</text>
  <rect x="406" y="198" width="318" height="32" rx="5" fill="#1B2A4A"/>
  <text x="418" y="219" font-size="13" fill="#FFFFFF">Prepare me for Thursday's board.</text>
  <text x="406" y="254" font-size="13" font-style="italic" fill="#64748B">only what is new goes in the prompt</text>
</g>
</svg>
<figcaption>The same board-prep request, typed from scratch and with the background already saved.</figcaption>
</figure>

## What are the three layers?

Think how you'd brief a new chief of staff. You'd tell them once who you are and how you like to work, hand over the files for each job, and after that a short request would do. You can set an assistant up the same way.

1. **Who you are, set once.** Your role, your business, who you write for, how you like things written and what you never want. Claude calls this Instructions for Claude and ChatGPT calls it custom instructions. It applies across your chats.
2. **What this piece of work is for, set per job.** A folder for one recurring job, with a short rules file inside saying what the folder is for, where things go and how to behave.
3. **What you want right now, in the prompt.** Only what is new today.

If you've only ever used the third layer, that's probably why it feels like hard work.

## Where does the folder come in?

A folder is something you already know how to use, and it stays on your computer whichever chat you open. In the Claude desktop app, on a paid plan, you can create a project from a folder on your computer. Claude can then read and save files there, so what it makes ends up somewhere you can find it. Other tools handle local files differently, so check what yours supports. Before client or board papers go in, check your company's rules on what may be shared with an AI tool.

A simple layout that works for most jobs:

- **inputs/** for what you bring in: notes, emails, reports, transcripts.
- **outputs/** for what it makes that is worth keeping, with the date at the front of the file name.
- **reference/** for background it should know but never change.
- **A rules file** at the top. With Claude the usual name is `CLAUDE.md`. Don't assume it's been read. Add a line to the project's instructions telling Claude to read that file before doing anything, then check in a fresh chat that it has.

## What goes in the rules file?

Six or seven lines are enough to start. For a monthly board meeting it might read like this:

> **Board prep.** Read this whole file before you do anything in this folder.
> This folder is for preparing our monthly board meeting. Papers for the next meeting go in inputs/. Last quarter's minutes and our three-year plan are in reference/.
> You prepare; I review and circulate. Nothing leaves this folder without me.
> If a figure is not in the papers, leave a visible gap rather than estimating it.
> Lead with the decisions the board needs to make, and put any summary after them.
> Keep anything you write to a single page unless I ask for more.

Keep anything about you out of it. That belongs in the first layer, and a file that only describes the job stays short and easy to change.

## One thing that can stop you

Often it's the laptop. A managed work machine may stop an assistant reaching local folders at all. A cloud-synced folder can also hold files marked "online only", which aren't actually stored on the machine. Use an ordinary local folder, or set the synced one to stay on the device, and ask whoever runs your IT before you start.

## Set it up in half an hour

1. **Write your standing instructions.** The quickest way is to ask the assistant to interview you. Paste this into a new chat:

<div class="bg-surface-2 border-l-4 border-primary rounded-r-xl p-6 lg:p-8" style="margin:2rem 0;">
<p class="ax-kicker ax-kicker--accent" style="margin:0 0 0.75rem;">Copy this prompt</p>
<p class="font-mono text-navy leading-relaxed" style="margin:0;">Interview me, one question at a time, to write my standing instructions: who I am, what I do, who I write for, how I like you to work, and anything you must always or never do. Play back what you understood after each answer. Then draft them in the first person, in under 1,500 characters, with nothing confidential, and show me the draft to correct.</p>
</div>

2. **Make one folder** for one job you do every week or every month. Add inputs, outputs and reference inside it.
3. **Write the rules file,** like the example above. Ask the assistant to draft it from a two-sentence description, then cut it down.
4. **Run one real task** in that folder and notice what you no longer had to explain.

After a week, look back for any background you had to explain twice. Add it to your instructions or to the rules file.

This is where our eight-week [Open Cohort AI Bootcamp for Business Leaders](/what-we-do/leadership-cohort/) starts. Week one builds the first version of what we call an AI Chief of Staff, and later weeks add to it using your own work.
