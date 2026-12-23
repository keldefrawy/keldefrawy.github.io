---
layout: brief
title: A Subexponential Quantum Algorithm in Isogeny-Based Cryptography (SQIsign and MIKE)
date: 2026-12-21
lab: Anthropic
art: wave
description: Anthropic announced a preprint on the supersingular endomorphism ring problem. Steve Weis named both schemes in his message to NIST’s PQC Forum.
source: https://groups.google.com/a/list.nist.gov/g/pqc-forum/c/CZmm6jeGy64
source_name: NIST’s PQC Forum archive · Steve Weis, December 21
references:
  - name: NIST’s third round of additional digital signatures
    url: https://csrc.nist.gov/News/2026/nist-advances-9-candidates-to-the-3rd-round-of-pqc
  - name: NIST’s Round 3 roster and HAWK withdrawal notice
    url: https://csrc.nist.gov/projects/pqc-dig-sig/round-3-additional-signatures
  - name: MIKE project · Module Isogeny Key Exchange
    url: https://mike.isogeni.es/
  - name: Public reporting on the announcement, December 22
    url: https://www.tokenpost.com/news/technology/80314
updates:
  - date: "2026-12-22"
    title: News coverage follows the forum post
    text: TokenPost covers the announcement with a focus on signatures. The original discussion also names a key exchange.
    source: TokenPost
    url: https://www.tokenpost.com/news/technology/80314
  - date: "2026-12-21"
    title: Steve Weis posts on Anthropic’s behalf
    text: The public announcement mentions SQIsign and MIKE. The two names refer to different uses of cryptography.
    source: NIST’s PQC Forum
    url: https://groups.google.com/a/list.nist.gov/g/pqc-forum/c/CZmm6jeGy64
  - date: "2026-07-29"
    title: The HAWK team withdraws
    text: NIST marks one of the original nine additional signature submissions as withdrawn and links to the team’s notice.
    source: NIST · Round 3 roster
    url: https://csrc.nist.gov/projects/pqc-dig-sig/round-3-additional-signatures
  - date: "2026-05-14"
    title: NIST announces nine Round 3 candidates
    text: SQIsign appears on the list of digital signatures selected for further evaluation.
    source: NIST
    url: https://csrc.nist.gov/News/2026/nist-advances-9-candidates-to-the-3rd-round-of-pqc
---

## Summary {#summary}

I date this release to **December 21**, when Steve Weis [posted on Anthropic’s behalf]({{ page.source }}) to NIST’s Post-Quantum Cryptography Forum. He named two projects, **SQIsign** and **MIKE**. The first question I wanted to settle was why both names appeared in a discussion that I initially associated with a signature competition.

The forum covers a wider range of topics than the competition. It helps to separate what each project does from the administrative status of its submission, if any.

## What I Expected {#expected}

I expected to find SQIsign on the [Round 3 roster](https://csrc.nist.gov/projects/pqc-dig-sig/round-3-additional-signatures). A signature lets a recipient check who signed a message under a particular public key. The [MIKE project](https://mike.isogeni.es/) addresses a different task. Its name stands for Module Isogeny Key Exchange, and its aim is to let two parties agree on a shared key without an interactive exchange.

| Project | Task | Where I check its status |
| --- | --- | --- |
| SQIsign | Digital signatures | NIST lists it as a Round 3 candidate for additional signatures. |
| MIKE | Non-interactive key exchange | The designers describe the proposal on their project site. It falls outside this signature process. |

## What Caught My Attention {#interesting}

A mailing list can carry a project announcement, a researcher’s interpretation and an official decision. All three may appear under the same domain. I look at the author and the capacity in which they are writing before I cite one of these messages. Here, Weis was announcing research for Anthropic. For a change in candidate status I would want a dated decision from NIST or a withdrawal from the submission team.

## What Surprised Me {#surprised}

Even a simple count depends on the date. NIST’s [May 14 announcement](https://csrc.nist.gov/News/2026/nist-advances-9-candidates-to-the-3rd-round-of-pqc) names nine candidates. The HAWK team later withdrew its submission, leaving eight as of December 21. The roster retains HAWK’s row with a notice. Counting names on that page gives a different answer from counting active submissions.

## What I Would Check {#checks}

I would save the date of the post, the identity of the speaker and a copy of the roster with its annotations. If the status changes, I can then say which event changed it and when. The [December 22 news coverage](https://www.tokenpost.com/news/technology/80314) also coincided with the release of [crypto-notes]({{ '/frontier-drops/anthropic-crypto-notes/' | relative_url }}). I keep the two announcements separate.

This entry covers the public record. I haven’t independently evaluated the preprint’s technical claims.
