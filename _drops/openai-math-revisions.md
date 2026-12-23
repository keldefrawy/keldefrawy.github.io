---
layout: brief
title: One Sign Error, Three Withdrawn Papers
date: 2026-10-07
lab: OpenAI
art: revision
description: A sign error in one manuscript affected two others. The first revision of OpenAI’s collection shows why I track dependencies between papers.
source: https://github.com/openai/math/blob/fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb/history.md#october-7-2026
source_name: OpenAI’s withdrawal and revision log
references:
  - name: October 6 withdrawal notice for the Weil classes paper
    url: https://github.com/openai/math/blob/fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb/preprints/Algebraicity-of-Weil-classes-on-split-abelian-eightfolds-September-18-2026/README.md
  - name: Revised table of contents · 719 manuscripts
    url: https://github.com/openai/math/blob/fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb/CONTENTS.md
  - name: Original release announcement
    url: https://openai.com/index/sharing-ai-progress-in-mathematics/
updates:
  - date: "2026-11-24"
    title: A reference added to the independent analysis
    text: Lekili and Sheridan added a reference to Katzarkov’s 2009 proposal. Their version note says the mathematical analysis was unchanged.
    url: https://arxiv.org/abs/2610.30976v2
    source: arXiv · Version history
  - date: "2026-10-22"
    title: Two mathematicians trace the sign error
    text: Yanki Lekili and Nick Sheridan explained how the sign conventions differ and identified a self-intersection that the proposed construction leaves in place.
    url: https://arxiv.org/abs/2610.30976v1
    source: Lekili and Sheridan · Rigidity, flexibility, and a sign error
  - date: "2026-10-07"
    title: OpenAI records three withdrawals
    text: The revision log lists the three papers together. Their individual notices are dated October 6. The revised catalog contains 719 manuscripts.
    url: https://github.com/openai/math/blob/fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb/history.md#october-7-2026
    source: OpenAI · Revision history
---

## Summary {#summary}

I use **October 7** for this entry because that’s the date on [OpenAI’s revision log](https://github.com/openai/math/blob/fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb/history.md#october-7-2026). The three individual withdrawal notices are dated **October 6**. The collection went from [722 manuscripts at launch]({{ '/frontier-drops/openai-math/' | relative_url }}) to [719](https://github.com/openai/math/blob/fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb/CONTENTS.md), still grouped into 372 families.

The three papers claimed results on cases of the Hodge conjecture. A sign error in a geometric construction affected all three proofs. The notices leave the truth of the claimed results open.

## What I Expected {#expected}

When I hear that a sign convention changed, my first question is whether I can translate the calculation by changing every sign. If the aim is to get a sum of zero, reversing every sign leaves that sum at zero. What matters here is the *relative* sign of two contributions.

## What Caught My Attention {#interesting}

The [notice for the paper on Weil classes](https://github.com/openai/math/blob/fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb/preprints/Algebraicity-of-Weil-classes-on-split-abelian-eightfolds-September-18-2026/README.md) makes it possible to see the issue with small numbers. The proof counts points where a geometric object crosses itself. Each crossing contributes either +1 or −1. The cancellation theorem the paper invokes requires a total of zero.

Suppose the initial signed count is −3. The paper proposes adding three local pieces. Here’s what happens under the convention the paper uses.

| Calculation | Starting count | Three contributions | Final count |
| --- | ---: | ---: | ---: |
| Original argument | −3 | +3 | 0 |
| Corrected signs | −3 | −3 | −6 |
| Corrected calculation in the opposite convention | +3 | +3 | +6 |

The first two rows illustrate the calculation in the notice. I added the third to test my first instinct. Reversing the convention still leaves the two contributions with the same sign. For an initial count of −*m*, with *m* positive, the corrected total is −2*m*.

## What Surprised Me {#surprised}

I’d normally trace a dependency by looking for a cited theorem. Here the two papers on K3 surfaces each **adapted a construction**. The notices for [Kuga–Satake correspondences](https://github.com/openai/math/blob/main/preprints/Algebraicity-of-Kuga-Satake-Correspondences-for-K3-Surfaces-October-3-2026/README.md) and [products of K3 surfaces](https://github.com/openai/math/blob/main/preprints/The-rational-Hodge-conjecture-for-products-of-K3-surfaces-October-4-2026/README.md) both identify the cancellation step. A search limited to applications of the first paper’s final theorem could miss that connection.

[Nathan Humphrey’s October 7 account](https://goodluckhavefun04.substack.com/p/a-sign-slip-in-openais-split-eightfold) describes the problem he encountered while trying to use the argument. [Yanki Lekili and Nick Sheridan](https://arxiv.org/html/2610.30976v2) explain that the papers and a theorem they draw on use opposite sign conventions. The papers claimed they could make every self-intersection have odd degree. Lekili and Sheridan show the construction always leaves one of degree two, precisely the case the proof has to exclude. Lekili and Sheridan limit their analysis to this part of the proof.

## What I Would Check {#checks}

For any proposed repair I’d ask where it establishes the zero count, then check how that step carries over to each K3 paper. I’d keep the original versions alongside the revision. Each withdrawal notice links to the archived manuscript.

The October 7 log also lists 14 other revisions, including proof repairs and clarified assumptions. Another 13 manuscripts received updates to references and version dates. I count these separately. That’s also why I label connections in [the crypto-notes map]({{ '/frontier-drops/anthropic-crypto-notes/#map' | relative_url }}). A citation tells me where to look. A proof dependency tells me what to recheck.
