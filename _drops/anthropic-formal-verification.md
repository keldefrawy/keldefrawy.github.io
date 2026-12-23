---
layout: brief
title: Formal Verification of 239 RISC-V Test Entry Points
date: 2026-10-22
lab: Anthropic
art: code
description: Anthropic and Theorem report proofs across 123 open-source libraries. Which programs and inputs do those proofs actually cover?
source: https://www.anthropic.com/research/formal-verification
source_name: Anthropic and Theorem on formal software verification
references:
  - name: Technical appendix · Crash freedom and agreement between builds, pp. 1–2
    url: https://assets.claude.com/6867eadf760258fa8b42a504600cd3c036d16358.pdf#page=2
  - name: Theorem’s guide to agreement and termination
    url: https://github.com/theorem-labs/oss-verify-proofs#what-a-proof-does-not-say
  - name: Technical appendix · LZO test assertions, p. 6
    url: https://assets.claude.com/6867eadf760258fa8b42a504600cd3c036d16358.pdf#page=6
---

The authors compiled libraries and their OSS-Fuzz test programs to RISC-V instructions, patching code where needed. For 239 selected entry points, they report proofs covering inputs smaller than 64 MiB. The technical appendix describes two guarantees. Neither the ordinary build nor the build with AddressSanitizer encounters a modeled fault, abort or unsupported operation. The two builds also agree on observable behavior, including reads and writes.

I check **termination** separately. Two executions can agree forever without either one finishing. Theorem’s documentation distinguishes an agreement proof from a proof that a program halts.

The Rocq proofs use a model of single-threaded, statically linked Linux programs with a fixed memory budget. AddressSanitizer can miss some errors. I would check which entry points and checks the proof covers before applying it to a particular build.

## Three Questions for a Proof About Code

1. Which version of the program and which instructions appear in the statement?
2. What must hold when the program starts?
3. What property follows when the program runs under those assumptions?

The LZO test on page 6 of the appendix illustrates why I read the assertions. It checks that compression succeeds. Only when the compressed data is smaller does it decompress the result and check for success and the original length. The displayed assertions alone leave byte-for-byte equality open. For example, `abc` and `xyz` have the same length.

I use the same questions in my reading of [Note 007 on machine code]({{ '/frontier-drops/anthropic-crypto-notes/#read-7' | relative_url }}) in the December release.
