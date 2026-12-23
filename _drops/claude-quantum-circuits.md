---
layout: brief
title: Quantum Circuit Design Across Eight Tasks
date: 2026-10-16
lab: Anthropic
art: quantum
description: Anthropic reports reductions in both gates and qubits for eight routines. I’d look at both counts behind the combined score.
source: https://www.anthropic.com/research/designing-efficient-quantum-circuits
source_name: Anthropic’s quantum circuit design study
---

What does a smaller quantum circuit mean? A design might use fewer qubits by doing more work in sequence. Another might use extra workspace to save operations.

Anthropic gave Claude specifications for eight routines, along with an automated evaluator. The problems included chemistry and physics simulations. The evaluator scored a design by multiplying the number of gates by the number of qubits.

For example, a circuit with 20 qubits and 100 gates gets the same score as one with 10 qubits and 200 gates. On a machine with room for only 12 qubits, just one of those designs fits. These are illustrative numbers.

## What I Would Compare

For each routine I’d put the specification, the reference design and the resource counts side by side. The first question is whether the two circuits perform the same task to the required precision. Then I can ask which resource the new design saves.

These are comparisons of circuit designs. Estimating the running time on a particular machine would also require choices about hardware and error correction.
