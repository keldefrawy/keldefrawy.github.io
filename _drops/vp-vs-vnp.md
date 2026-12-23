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
updates:
  - date: "2026-12-17"
    title: Valiant discusses the proof
    text: Harvard’s interview with Leslie Valiant reports that mathematicians were still reviewing the work.
    url: https://seas.harvard.edu/news/47-year-old-math-problem-was-solved-ai
    source: Harvard SEAS
  - date: "2026-12-03"
    title: A comparison of the two announcements
    text: Quanta traces the order of publication and explains why the Boolean P versus NP question remains open.
    url: https://www.quantamagazine.org/updates/transformation/dual-proofs-of-the-longstanding-vp-versus-vnp-conjecture/
    source: Quanta Magazine
  - date: "2026-11-24"
    title: OpenAI extends its result
    text: Two new manuscripts incorporate the November 23 result into a hierarchy theorem and stronger circuit lower bounds.
    url: https://github.com/openai/math/blob/main/history.md#november-24-2026
    source: OpenAI
  - date: "2026-11-23"
    title: Two public preprints
    text: Anthropic and OpenAI each report a separation of VP and VNP over every field.
    url: https://hexagonmath.org/2611.00954
    source: Anthropic on Hexagon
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

## Summary {#summary}

On November 23, [Anthropic](https://hexagonmath.org/2611.00954) and [OpenAI](https://github.com/openai/math/blob/main/history.md#november-23-2026) released separate preprints on a question Leslie Valiant posed in 1979. Both report **VP ≠ VNP over every field**. Anthropic credits an internal Claude research model with the discovery. OpenAI dates its internal result to November 6. I use the public release date here.

The question I start with is whether an enormous sum of easy polynomials always has a short calculation. An arithmetic circuit starts from variables and constants, adds, subtracts and multiplies, and can reuse the output of any earlier gate.

## What I Expected {#expected}

I would expect the number of terms in a polynomial to tell me very little about the circuit size. Try four squarings below. The fifth gate produces a polynomial with 17 terms. One more gate nearly doubles that count.

{% include vp-example.html %}

Both VP and VNP require the degree and number of variables to grow at most polynomially with the family index. In **VP**, polynomial-size circuits compute the polynomials. In **VNP**, one VP computation describes a summand and we sum over every Boolean assignment to polynomially many extra variables. The challenge is to rule out every short way of reorganizing that sum, including ones that exploit cancellation.

## What Caught My Attention {#interesting}

I would lead with the directed Hamiltonian cycle polynomial. Comparing [Anthropic’s statement](https://hexagonmath.org/2611.00954) with [OpenAI’s original Lean notes](https://github.com/openai/math/blob/f5702854040e97fa7675c21ba37a9608f5f92dd3/lean/docs/379.md) explains why.

| Polynomial | What one product represents | Fields covered by both lower bounds |
| --- | --- | --- |
| Directed Hamiltonian cycle | One directed tour through every vertex exactly once | Every field |
| Permanent | One choice of a matrix entry in every row and every column | Fields of characteristic other than two |

For a two-by-two matrix with rows (a, b) and (c, d), the permanent is ad + bc and the determinant is ad − bc. In characteristic two, addition and subtraction agree. The signs in the determinant disappear in every dimension, so the permanent inherits the determinant’s polynomial-size circuit.

## What Surprised Me {#surprised}

Even the starting point of a tour matters when writing the sum. Give every directed edge a variable and multiply along each tour. On three vertices, starting at vertex 1 gives two products, one per direction. Allow all three starting points and each product appears three times. In characteristic three that entire sum vanishes. I would fix the start explicitly before using permutations to encode the tours.

## What I Would Check {#checks}

I would check that each Lean statement counts the advertised operations, allows reuse, and requires equality of formal polynomials. For instance, x² and x agree on both Boolean inputs and have different coefficients. That distinction helps explain why [P versus NP remains open](https://www.quantamagazine.org/updates/transformation/dual-proofs-of-the-longstanding-vp-versus-vnp-conjecture/). It concerns decisions on finite strings.

Both groups released Lean formalizations. [Harvard’s December 17 interview](https://seas.harvard.edu/news/47-year-old-math-problem-was-solved-ai) described human review as ongoing. I haven’t independently verified the proofs. The [November 24 follow-up]({{ '/frontier-drops/arithmetic-circuits/' | relative_url }}) puts the separation in a larger hierarchy.
