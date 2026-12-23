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
---

I use **October 7** for this entry because that’s the date on OpenAI’s revision log. The three individual withdrawal notices are dated **October 6**. The collection went from [722 manuscripts at launch]({{ '/frontier-drops/openai-math/' | relative_url }}) to 719, still grouped into 372 families.

## What I Check in a Revision

I start with the dependency. Does another paper cite the result for context, or does its proof need the statement that changed? Here, a sign error in a paper on Weil classes invalidated a construction that two papers on K3 surfaces also relied on.

The same update lists revisions to 14 other manuscripts, including proof repairs and clarifications of assumptions. Another 13 received updates to their references and version dates. I count these separately from the withdrawals.

This is one reason I label connections in [the crypto-notes map]({{ '/frontier-drops/anthropic-crypto-notes/#map' | relative_url }}). A citation and a proof dependency answer different questions.
