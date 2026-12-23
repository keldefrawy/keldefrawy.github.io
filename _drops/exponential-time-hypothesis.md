---
layout: brief
title: Two Reported Refutations of the Exponential Time Hypothesis
date: 2026-10-26
lab: OpenAI
second_lab: Anthropic
art: logic
description: Two announcements appeared on the same day in California. I separate the authors’ timelines from the public releases and the subsequent review.
source: https://openai.com/index/building-scientific-understanding-with-academic-communities/
source_name: OpenAI’s announcement and review plans
references:
  - name: Anthropic’s public release record
    url: https://github.com/anthropics/formal-math/pull/31
  - name: GitHub’s timestamp for the merge
    url: https://api.github.com/repos/anthropics/formal-math/pulls/31
  - name: Quanta Magazine · Interviews about the two announcements
    url: https://www.quantamagazine.org/disproof-of-a-flagship-hypothesis-leaves-computer-scientists-reeling-20261221/
updates:
  - date: "2026-12-21"
    title: Researchers describe the first days of review
    text: Quanta reconstructs the October discussions with researchers, including an exchange about how broadly to share the work.
    source: Quanta Magazine
    url: https://www.quantamagazine.org/disproof-of-a-flagship-hypothesis-leaves-computer-scientists-reeling-20261221/
  - date: "2026-10-26"
    title: Both announcements become public
    text: OpenAI announces the review group. Anthropic’s repository records the public merge at 8:07 p.m. Pacific.
    source: Anthropic · GitHub
    url: https://github.com/anthropics/formal-math/pull/31
  - date: "2026-10-21"
    title: A conversation about access
    text: According to Quanta’s later account, Ryan Williams consulted four colleagues about how to handle a potential result.
    source: Quanta Magazine
    url: https://www.quantamagazine.org/disproof-of-a-flagship-hypothesis-leaves-computer-scientists-reeling-20261221/
  - date: "2026-10-17"
    title: OpenAI dates its formalization
    text: OpenAI dates its written argument to October 16 and its Lean formalization to the following day. It supplied these dates in the October 26 announcement.
    source: OpenAI
    url: https://openai.com/index/building-scientific-understanding-with-academic-communities/
---

## Summary {#summary}

The Exponential Time Hypothesis concerns how the time needed to decide 3-SAT grows with the number of variables. On October 26, OpenAI and Anthropic each announced what they described as a refutation. I wanted to know how much of the chronology I could establish independently and how the work reached outside researchers.

The distinction matters because a date in an announcement can refer to a private draft, a public artifact or a review. Here, all three appear in accounts of the same week.

## What I Expected {#expected}

I expected a repository timestamp to settle the order of publication. It settles one narrow question very well. GitHub records when a change merged. It cannot tell me when an author first had the argument, who had already seen a private copy or when someone first understood it.

| Event | Where I found the date | What it dates |
| --- | --- | --- |
| October 16–17 | [OpenAI’s account]({{ page.source }}) | A written argument and a Lean formalization |
| October 21 | [Quanta’s interviews](https://www.quantamagazine.org/disproof-of-a-flagship-hypothesis-leaves-computer-scientists-reeling-20261221/) | A discussion about sharing the work |
| October 26 | [Public repository](https://github.com/anthropics/formal-math/pull/31) | Anthropic’s merge in California time |

## What Caught My Attention {#interesting}

OpenAI named Russell Impagliazzo, Ramamohan Paturi and Ryan Williams to lead a group examining the work. Impagliazzo and Paturi were among the researchers who proposed the hypothesis. I am particularly interested in the group’s request for public access to the underlying material. It gives readers outside the group the opportunity to refer to the same version when they raise a question.

[Quanta’s December account](https://www.quantamagazine.org/disproof-of-a-flagship-hypothesis-leaves-computer-scientists-reeling-20261221/) adds a detail missing from the release record. Williams had already asked four colleagues how they would handle a result of this kind. They urged broad access. That conversation predates both announcements.

## What Surprised Me {#surprised}

I could get two different publication dates from the same merge. GitHub’s [public metadata](https://api.github.com/repos/anthropics/formal-math/pulls/31) gives October 27 at 03:07 UTC. In California that was **October 26 at 8:07 p.m.** A timeline assembled from the dates on the two sites could easily put a day between events that took place on the same calendar day locally.

## What I Would Check {#checks}

I would keep a separate citation for each judgment about the work. A repository approval records a decision to merge. An author’s account of formalization records what the author says was completed. An independent assessment should identify the version examined, the scope of the check and the people responsible for it.

I would date any such assessment to its own publication. OpenAI’s announcement names the reviewers and Quanta describes their reactions. Neither serves as a signed conclusion from the group. I haven’t independently verified either proof.
