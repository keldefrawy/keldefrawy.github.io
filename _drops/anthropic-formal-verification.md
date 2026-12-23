---
layout: brief
title: Formal Verification of 239 RISC-V Test Entry Points
date: 2026-10-22
lab: Anthropic
art: code
description: Anthropic and Theorem report proofs across 123 open-source libraries. Which programs and inputs do those proofs actually cover?
source: https://www.anthropic.com/research/formal-verification
source_name: Anthropic and Theorem on formal software verification
---

The authors compiled libraries and their OSS-Fuzz test programs to RISC-V instructions, patching code where needed. They report normal exit for 239 selected entry points on every input smaller than 64 MB, with no failed assertions or memory errors detected by the modeled AddressSanitizer checks.

The Rocq proofs use a model of single-threaded, statically linked Linux programs with a fixed memory budget. AddressSanitizer can miss some errors. I would check which entry points and checks the proof covers before applying it to a particular build.

## Three Questions for a Proof About Code

1. Which version of the program and which instructions appear in the statement?
2. What must hold when the program starts?
3. What property follows when the program runs under those assumptions?

One example from the report is a compression test. It checks that decompressing a compressed input gives back the original bytes. A proof that this assertion always passes tells me something about the output. A proof that a routine stays within a buffer would leave that question open.

I use the same questions in my reading of [Note 007 on machine code]({{ '/frontier-drops/anthropic-crypto-notes/#read-7' | relative_url }}) in the December release.
