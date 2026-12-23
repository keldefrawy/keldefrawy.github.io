---
layout: brief
title: VP vs. VNP and Two Proposed Proofs
date: 2026-11-23
lab: Anthropic
second_lab: OpenAI
art: polynomial
description: Two preprints report a separation of VP and VNP over every field. I start with a smaller question. How many operations does it take to compute a polynomial?
source: https://hexagonmath.org/2611.00954
source_name: Anthropic’s preprint on VP and VNP
references:
  - name: OpenAI’s November 23 release log
    url: https://github.com/openai/math/blob/main/history.md#november-23-2026
  - name: OpenAI’s original formalization notes
    url: https://github.com/openai/math/blob/f5702854040e97fa7675c21ba37a9608f5f92dd3/lean/docs/379.md
  - name: Harvard interview on the review process, December 17
    url: https://seas.harvard.edu/news/47-year-old-math-problem-was-solved-ai
  - name: Quanta Magazine on Valiant’s conjecture
    url: https://www.quantamagazine.org/updates/transformation/dual-proofs-of-the-longstanding-vp-versus-vnp-conjecture/
  - name: Lance Fortnow on the distinction between arithmetic and Boolean computation
    url: https://blog.computationalcomplexity.org/2026/11/vp-vnp.html
---

On November 23, Anthropic and OpenAI released separate preprints on a question Leslie Valiant posed in 1979. Both report that **VP and VNP are different**. OpenAI dates its internal result to November 6. I use the public release date here.

## What Is Being Counted?

An arithmetic circuit builds a polynomial from variables and constants by adding and multiplying. It can reuse the value computed at a gate. That detail makes it difficult to infer the cost of a computation by looking at the finished polynomial.

{% include vp-example.html %}

## What the Two Classes Mean

In both classes, the degree and the number of variables grow at most polynomially with the family index. A family belongs to VP if polynomial-size arithmetic circuits compute its members. A family belongs to VNP if each member can be written as a sum of a VP polynomial over all Boolean settings of polynomially many extra variables.

A long sum might have a much shorter circuit. To separate the classes, it suffices to exhibit a family in VNP and prove that **no** polynomial-size circuit family computes it. Both preprints report such a lower bound for the directed Hamiltonian cycle polynomial over every field. For the permanent, both results exclude fields of characteristic two.

To picture the Hamiltonian cycle polynomial, give every directed edge of a complete graph a variable. Multiply the variables along a cycle that visits every vertex exactly once and returns to its starting point. Then add up those products, counting each directed cycle once.

## Does This Settle P vs. NP?

No. The objects here are formal polynomials. P and NP concern decision problems on finite strings. The analogy between the questions is useful, but the conclusions belong to different computational models.

## What Has Been Checked?

Both groups released Lean formalizations. As of December 17, Harvard’s interview with Valiant described human review as ongoing. One question I would ask when reading either formalization is whether its definition of a circuit allows all the operations the published theorem covers.

The [November 24 follow-up]({{ '/frontier-drops/arithmetic-circuits/' | relative_url }}) places the separation in a larger hierarchy. I haven’t independently verified the proofs.
