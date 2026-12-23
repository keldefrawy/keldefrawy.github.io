---
layout: brief
title: Formal Verification of 239 RISC-V Test Entry Points
date: 2026-10-22
lab: Anthropic
art: code
description: Anthropic and Theorem report proofs across 123 open-source libraries. I use a compression test to see what a passing assertion tells me about the output.
source: https://www.anthropic.com/research/formal-verification
source_name: Anthropic and Theorem on formal software verification
updates:
  - date: "2026-12-19"
    title: Theorem adds six zlib proofs
    text: Five cover the minigzip test. The sixth completes the set of halting proofs for the four builds of the dictionary test.
    url: https://github.com/theorem-labs/oss-verify-proofs/releases/tag/v2026.12.3
    source: Theorem · Release 2026.12.3
  - date: "2026-11-21"
    title: Theorem revises the zlib statements
    text: Moving from zlib 1.3.1 to a patched build of 1.4 changed the meaning of all 146 existing zlib statements.
    url: https://github.com/theorem-labs/oss-verify-proofs/releases/tag/v2026.11.3
    source: Theorem · Release 2026.11.3
  - date: "2026-11-11"
    title: A proposal to cover more ways of calling a library
    text: Tristan Lim and colleagues examine which uses of an API a test program covers and propose modeling all permitted call sequences.
    url: https://arxiv.org/abs/2611.15207
    source: Pre-QED · arXiv
  - date: "2026-10-22"
    title: Anthropic and Theorem report results for 239 entry points
    text: The first public release included 138 proved statements covering 60 test programs in 25 projects.
    url: https://github.com/theorem-labs/oss-verify-proofs/releases/tag/v2026.10.0
    source: Theorem · Release 2026.10.0
references:
  - name: Technical appendix · Crash freedom and agreement between builds, pp. 1–2
    url: https://assets.claude.com/6867eadf760258fa8b42a504600cd3c036d16358.pdf#page=2
  - name: Theorem’s guide to agreement and termination
    url: https://github.com/theorem-labs/oss-verify-proofs#what-a-proof-does-not-say
  - name: Technical appendix · LZO test assertions, p. 6
    url: https://assets.claude.com/6867eadf760258fa8b42a504600cd3c036d16358.pdf#page=6
  - name: Theorem · How the public proofs relate to the original builds
    url: https://github.com/theorem-labs/oss-verify-proofs/blob/main/docs/origin.md
  - name: Lim and colleagues · Pre-QED
    url: https://arxiv.org/abs/2611.15207
---

## Summary {#summary}

I’d start with the small program that calls a library during a test. It decides which functions to call, in what order and what to check when they return. Those choices become part of the theorem.

[Anthropic and Theorem](https://www.anthropic.com/research/formal-verification) compiled OSS-Fuzz test programs and the libraries they call to RISC-V instructions, patching code where needed. They report that Rocq checked proofs for 239 selected entry points.

I count the public evidence separately. [Theorem’s first release](https://github.com/theorem-labs/oss-verify-proofs/releases/tag/v2026.10.0) included 138 proved statements about 60 test programs in 25 projects. One program can have several builds and several theorems. Theorem adapted the proofs to the binaries it published.

## What I Expected {#expected}

When I read that a program always exits normally, I expect a proof that every run finishes. The [technical appendix](https://assets.claude.com/6867eadf760258fa8b42a504600cd3c036d16358.pdf#page=2) describes two properties for inputs smaller than 64 MiB. It compares an ordinary build with one that includes AddressSanitizer, which adds checks for certain memory errors. [Theorem’s documentation](https://github.com/theorem-labs/oss-verify-proofs#what-a-proof-does-not-say) makes the third question explicit.

| Question | What the statement establishes |
| --- | --- |
| Can either build crash? | Both avoid faults, aborts and operations the model cannot interpret. |
| Do the builds agree? | They produce the same observable behavior, including reads and writes. |
| Must the program finish? | A separate halting theorem requires every covered run to end with an allowed exit status. |

Two executions could both print the same line and then loop silently forever. They would agree. I’d still need the halting theorem to rule out that possibility.

## What Caught My Attention {#interesting}

The [LZO compression test](https://assets.claude.com/6867eadf760258fa8b42a504600cd3c036d16358.pdf#page=6) illustrates how much depends on a few lines of code. It checks that compression succeeds. Only when the result is smaller than the input does the test decompress it. On that path it checks for success and verifies the original length.

I’d also want to know whether I got back **the same bytes**. The strings `abc` and `xyz` both have length three. To establish equality I’d look for a byte comparison or a separate proof about the contents. The displayed assertions alone leave that question open.

## What Surprised Me {#surprised}

The [November 21 release](https://github.com/theorem-labs/oss-verify-proofs/releases/tag/v2026.11.3) changed the meaning of all 146 existing zlib statements when the project moved to a new build. Even a theorem with the same name can now refer to different machine instructions. That makes the build record as useful to me as the proof count.

## What I Would Check {#checks}

1. **Which executable?** I’d match the [build record](https://github.com/theorem-labs/oss-verify-proofs/blob/main/docs/origin.md) to the library version, patches and test program I care about.
2. **Which assumptions?** The October study models a single-threaded, statically linked Linux program with a fixed memory budget. I’d check whether my application fits that model and which errors its instrumentation detects.
3. **Which calls?** A client might reuse a compression context for several messages. I’d look for that sequence in the test. [Lim and colleagues](https://arxiv.org/abs/2611.15207) ask how to cover every call sequence an API permits.

I use the same questions in my reading of [Note 007 on machine code]({{ '/frontier-drops/anthropic-crypto-notes/#read-7' | relative_url }}) in the December release.
