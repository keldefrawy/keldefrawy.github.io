---
layout: brief
title: A Subexponential Quantum Algorithm in Isogeny-Based Cryptography (SQIsign and MIKE)
date: 2026-12-21
lab: Anthropic
art: wave
description: Anthropic announced a preprint on the supersingular endomorphism ring problem. Steve Weis named both schemes in his message to NIST’s PQC Forum.
source: https://groups.google.com/a/list.nist.gov/g/pqc-forum
source_name: NIST’s PQC Forum archive · Steve Weis, December 21
references:
  - name: NIST’s third round of additional digital signatures
    url: https://csrc.nist.gov/News/2026/nist-advances-9-candidates-to-the-3rd-round-of-pqc
  - name: MIKE project · Module Isogeny Key Exchange
    url: https://mike.isogeni.es/
  - name: Public reporting on the announcement, December 22
    url: https://www.tokenpost.com/news/technology/80314
---

## A Signature and a Key Exchange

The two names in the announcement refer to different tasks. **SQIsign** is a digital signature scheme. NIST lists it among the nine candidates in the third round of its additional signatures process.

**MIKE** stands for Module Isogeny Key Exchange. Its designers describe it as a non-interactive way for two parties to agree on a shared key. A mention on NIST’s discussion list doesn’t confer candidate status.

## Two Releases in Two Days

I date this entry to **December 21**, when the first version of the paper appeared on Hexagon and Weis posted on Anthropic’s behalf. Some news coverage followed on **December 22**, the same day Anthropic released [crypto-notes]({{ '/frontier-drops/anthropic-crypto-notes/' | relative_url }}). That collection of 222 research notes has its own entry here.

This entry records the announcement. I haven’t independently evaluated the paper’s claims.
