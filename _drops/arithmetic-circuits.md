---
layout: brief
title: From VP vs. VNP to an Arithmetic Circuit Hierarchy
date: 2026-11-24
lab: OpenAI
art: hierarchy
description: OpenAI followed its VP versus VNP announcement with nine manuscripts. Two of them extend the previous day’s result.
source: https://github.com/openai/math/blob/main/history.md#november-24-2026
source_name: OpenAI’s November 24 release history
updates:
  - date: "2026-12-12"
    title: A follow-up on tensor geometry
    text: OpenAI traces its new work on transcendence to the tensor geometry developed in the November release.
    url: https://github.com/openai/math/blob/main/history.md#december-12-2026
    source: OpenAI
  - date: "2026-12-03"
    title: The connection to quantum entanglement
    text: Matthias Christandl explains the tensor methods behind the reported matrix multiplication and polynomial lower bounds.
    url: https://quantum.microsoft.com/en-us/insights/blogs/quantum-entanglement-story-hidden-in-recent-ai-breakthroughs
    source: Microsoft Quantum
  - date: "2026-11-24"
    title: Nine manuscripts in two families
    text: OpenAI reports three strict inclusions in Valiant’s hierarchy and publishes Lean formalizations of selected results.
    url: https://github.com/openai/math/blob/main/history.md#november-24-2026
    source: OpenAI
references:
  - name: Paths, trees and grids separate Valiant’s hierarchy
    url: https://github.com/openai/math/blob/main/preprints/Paths-trees-and-grids-separate-Valiants-hierarchy-November-24-2026/paper.pdf
  - name: Circuit lower bounds for Hamiltonian cycle and the permanent
    url: https://github.com/openai/math/blob/main/preprints/Circuit-lower-bounds-for-Hamiltonian-cycle-and-the-permanent-November-24-2026/paper.pdf
  - name: Family 379 · Arithmetic circuits and formalization scope
    url: https://github.com/openai/math/blob/main/lean/docs/379.md
  - name: Family 107 · Matrix multiplication
    url: https://github.com/openai/math/blob/main/lean/docs/107.md
  - name: Family 380 · Linear programming
    url: https://github.com/openai/math/blob/main/lean/docs/380.md
---

## Summary {#summary}

OpenAI’s [November 24 release](https://github.com/openai/math/blob/main/history.md#november-24-2026) reports three strict inclusions over every field, **VF ⊊ VBP ⊊ VP ⊊ VNP**. Each step gives the computation more freedom. The paper gives a polynomial family at each step that admits a short description in the larger class and requires superpolynomial size in the smaller one.

I group two of the nine manuscripts with the [November 23 announcement]({{ '/frontier-drops/vp-vs-vnp/' | relative_url }}). OpenAI says the hierarchy paper and the [circuit lower bounds paper](https://github.com/openai/math/blob/main/preprints/Circuit-lower-bounds-for-Hamiltonian-cycle-and-the-permanent-November-24-2026/paper.pdf) subsume its earlier result. Counting all three as independent evidence would overstate the case.

## What I Expected {#expected}

I would expect reuse to help. An arithmetic formula (VF) is a tree. Using a subcalculation in two places means writing it twice. A branching program (VBP) can merge paths. It multiplies affine linear expressions along each path from source to sink and sums the products. An arithmetic circuit (VP) can multiply two previously computed results and reuse both elsewhere. VNP also permits a sum over all assignments to polynomially many extra bits, potentially giving exponentially many summands.

The difficult question is whether *every* formula for a given family has to pay for that duplication. Expanding one circuit into a large tree leaves open the possibility of a different, much shorter formula.

## What Caught My Attention {#interesting}

[Theorem 1.1 of the hierarchy paper](https://github.com/openai/math/blob/main/preprints/Paths-trees-and-grids-separate-Valiants-hierarchy-November-24-2026/paper.pdf) uses one recipe three times. Give each edge of a graph one of n labels. Each vertex has a table of variables indexed by the labels on its incident edges. Multiply the selected entries, one per vertex, then sum over all edge labelings. The paper calls this polynomial a *state sum*.

| Graph family | Polynomial-size description | Model requiring superpolynomial size |
| --- | --- | --- |
| Path on n vertices | Branching program (VBP) | Formula (VF) |
| Complete binary tree with about n vertices | Circuit (VP) | Branching program (VBP) |
| n × n square grid | One VP circuit summed over all bit strings of a fixed length (VNP) | Circuit (VP) |

On a three-vertex path, the tables are a row vector, a matrix and a column vector. For a fixed label on the second edge, I can sum over the first label once and keep that subtotal. On a tree I can do this in each subtree, then multiply two subtotals at their parent.

For the grid, a bit string can encode one assignment of labels to edges. Each vertex touches at most four edges, so its table has at most n⁴ entries. A single polynomial-size circuit can look up and multiply the selected entries, returning zero for an invalid encoding. Summing over the bit strings then gives the grid polynomial.

## What Surprised Me {#surprised}

A row-by-row calculation on the grid can face n<sup>n</sup> possible labelings across one cut. That explains why I would hesitate to use that algorithm. It tells me little about an arbitrary circuit, which could ignore the rows entirely. The reported lower bound covers even circuits that can rearrange the calculation and cancel terms.

## What I Would Check {#checks}

I would compare the quantifiers in the grid theorem with [OpenAI’s Lean scope note](https://github.com/openai/math/blob/main/lean/docs/379.md). Ruling out every fixed polynomial size suffices for the separation. The paper also bounds how fast the exponent must grow. For large n, it is at least a positive constant times the twelfth root of log n. OpenAI reports all three strict inclusions formalized and lists that sharper grid estimate as unformalized. I haven’t independently verified the proofs.

I would keep the other cost measures separate. The reported [9/4 matrix multiplication exponent](https://github.com/openai/math/blob/main/lean/docs/107.md) concerns division-free arithmetic. The [strongly polynomial linear programming result](https://github.com/openai/math/blob/main/lean/docs/380.md) bounds instruction counts in terms of variables and constraints, with a separate bound on the bit lengths of stored rationals.
