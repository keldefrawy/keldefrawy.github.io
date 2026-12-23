---
layout: brief
title: From VP vs. VNP to an Arithmetic Circuit Hierarchy
date: 2026-11-24
lab: OpenAI
art: hierarchy
description: OpenAI followed its VP versus VNP announcement with nine manuscripts. Two of them extend the previous day’s result.
source: https://github.com/openai/math/blob/main/history.md#november-24-2026
source_name: OpenAI’s November 24 release history
references:
  - name: Family 379 · Arithmetic circuits and formalization scope
    url: https://github.com/openai/math/blob/main/lean/docs/379.md
  - name: Family 107 · Matrix multiplication
    url: https://github.com/openai/math/blob/main/lean/docs/107.md
  - name: Family 380 · Linear programming
    url: https://github.com/openai/math/blob/main/lean/docs/380.md
---

I read two of the nine titles together with the [November 23 announcement]({{ '/frontier-drops/vp-vs-vnp/' | relative_url }}). OpenAI says the hierarchy paper and the circuit lower bounds paper subsume its earlier VP versus VNP manuscript. Counting all three as independent evidence would overstate the case.

## What Changed in a Day?

The hierarchy paper reports three strict inclusions, **VF ⊊ VBP ⊊ VP ⊊ VNP**. The first two classes correspond to arithmetic formulas and algebraic branching programs. The last two are the classes in the previous day’s announcement.

I find the distinction between a separation and its quantitative bound particularly useful here. OpenAI reports Lean proofs of all three strict inclusions over every field. For the square-grid example used in the last separation, the paper gives a more precise lower bound. OpenAI lists that stronger estimate as unformalized.

## Two Other Threads

The same release reports an exact value of 9/4 for the square matrix multiplication exponent and a strongly polynomial algorithm for rational linear programming. Each has its own computational model and a separate record of what was formalized. I’ve linked those records below.
