---
layout: brief
title: One Sign Error, Three Withdrawn Papers
date: 2026-10-07
lab: OpenAI
art: revision
description: A sign error in one manuscript affected two others. The first revision of OpenAI’s collection shows why I track dependencies between papers.
source: https://github.com/openai/math/blob/main/history.md#october-7-2026
source_name: OpenAI’s withdrawal and revision log
references:
  - name: Original release announcement
    url: https://openai.com/index/sharing-ai-progress-in-mathematics/
---

A day after opening its collection, OpenAI withdrew three manuscripts. Its revision log describes a sign error in an argument about Weil classes. Two papers on K3 surfaces relied on the same construction.

## What I Check in a Revision

I start with the dependency. Does another paper cite the result for context, or does its proof need the statement that changed? In this case OpenAI identified the shared construction and withdrew all three papers.

The same update lists revisions to 14 other manuscripts, including proof repairs and clarifications of assumptions. Another 13 received updates to their references and version dates. I count these separately from the withdrawals.

This is one reason I label connections in [the crypto-notes map]({{ '/frontier-drops/anthropic-crypto-notes/#map' | relative_url }}). A citation and a proof dependency answer different questions.
