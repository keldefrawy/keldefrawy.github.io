---
layout: brief
title: Quantum Circuit Design Across Eight Tasks
date: 2026-10-16
lab: Anthropic
art: quantum
description: The new circuits use fewer Toffoli gates and fewer qubits on seven of eight tasks. I trace the savings in a routine for simulating an iron–sulfur cluster.
source: https://www.anthropic.com/research/designing-efficient-quantum-circuits
source_name: Anthropic’s quantum circuit design study
updates:
  - date: "2026-11-17"
    title: What the chemistry estimates cover
    text: In an interview, QuEra’s Yuval Boger explains how a routine’s share of the total cost limits the savings for a full application.
    url: https://www.rdworldonline.com/queras-yuval-boger-on-ai-designed-quantum-circuits-and-drug-discovery/
    source: R&D World · Brian Buntz
  - date: "2026-10-16"
    title: Anthropic describes the eight circuit design tasks
    text: The authors gave Claude a specification for each task and used a separate program to test and score the proposed circuits.
    url: https://www.anthropic.com/research/designing-efficient-quantum-circuits
    source: Anthropic
references:
  - name: Gu, Kemeny, Yelin and Lukin · Research paper
    url: https://arxiv.org/abs/2610.22367
  - name: Fe₂S₂ · Circuit costs, examples and tests
    url: https://github.com/andigu/uncompute/blob/64b5a13aa249f1360846657392e6c66817b26d0f/tasks/chemistry-fe2s2/README.md
  - name: R&D World · Interview with Yuval Boger
    url: https://www.rdworldonline.com/queras-yuval-boger-on-ai-designed-quantum-circuits-and-drug-discovery/
---

## Summary {#summary}

The authors report a factor of 4.1 improvement for one routine in a chemistry simulation. I want to see the two numbers behind that claim. How many expensive operations does the circuit perform? How many qubits does it need at the busiest point?

[Anthropic](https://www.anthropic.com/research/designing-efficient-quantum-circuits) gave Claude specifications for eight routines and feedback from an automated evaluator. The [research paper](https://arxiv.org/abs/2610.22367) reports that **seven of the eight** improved on both measures. The eighth offered new ways to trade one resource for the other. I chose the chemistry example because the authors publish enough detail to trace the savings to a particular operation.

## What I Expected {#expected}

I’d expect a circuit that keeps more intermediate results around to save work at the cost of extra qubits. The evaluator multiplies the number of Toffoli gates, a costly type of operation, by the peak number of qubits in use. That score can hide the choice.

Take two hypothetical designs. One uses 20 qubits and 100 Toffolis. The other uses 10 qubits and 200 Toffolis. Both score 2,000. If I have 12 qubits available, only the second design fits.

## What Caught My Attention {#interesting}

For the iron–sulfur cluster Fe₂S₂, the authors study one part of a simulation step. The circuit chooses a term from a table, applies the corresponding operation and clears its temporary work. Here are the [authors’ counts for that routine](https://github.com/andigu/uncompute/blob/64b5a13aa249f1360846657392e6c66817b26d0f/tasks/chemistry-fe2s2/README.md#certified-results).

| Circuit | Toffoli gates | Peak qubits | Product |
| --- | ---: | ---: | ---: |
| Reference | 55,473 | 139 | 7,710,747 |
| New design | 14,978 | 126 | 1,887,228 |

Dividing the two scores gives the reported factor of 4.1. The operation count fell by 73% and the peak qubit count by 9.4%. If I had 130 logical qubits available to this routine, the smaller change would decide which circuit I could use.

## What Surprised Me {#surprised}

I can account for **about 92% of the Toffoli savings** by following [one step](https://github.com/andigu/uncompute/blob/64b5a13aa249f1360846657392e6c66817b26d0f/tasks/chemistry-fe2s2/README.md#4-discovered-circuit). The reference circuit spends 41,050 Toffolis applying the selected operation. The new circuit groups 41,052 terms into 3,221 blocks. It spends 3,327 Toffolis selecting block representatives and 534 adapting them to the requested terms. That saves 37,189 of the 40,495 Toffolis eliminated overall.

The [chemistry supplement](https://arxiv.org/html/2610.22367v1#S4.SS0.SSS0.Px1) explains why this works. The two iron atoms have similar surroundings. For some pairs of terms, swapping the atoms’ roles transforms one operation exactly into the other. That lets the circuit reuse work even when the two terms carry different weights in the model.

## What I Would Check {#checks}

I’d start with [row zero of the lookup table](https://github.com/andigu/uncompute/blob/64b5a13aa249f1360846657392e6c66817b26d0f/tasks/chemistry-fe2s2/README.md#33-correctness-and-examples). The circuit compares a 16-bit value with that row’s threshold. At 8,249 it should choose term zero and flip four bits. At 8,250 it should choose term 36,653 and leave the bits unchanged. I’d also check the sign and make sure the workspace is clear. The authors test these boundaries and sample additional inputs.

As [QuEra’s Yuval Boger points out](https://www.rdworldonline.com/queras-yuval-boger-on-ai-designed-quantum-circuits-and-drug-discovery/), the saving for a full application depends on how much work this routine accounts for. Suppose it originally used half of all Toffolis. Holding everything else fixed, a 73% reduction here would cut the total by 36.5%. I’d still need a schedule for the operations and an error correction model to estimate runtime on a particular machine.
