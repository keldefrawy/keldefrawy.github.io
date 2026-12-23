---
layout: brief
title: Anthropic and OpenAI’s Joint Statement on Cryptography
date: 2026-12-05
lab: Anthropic
second_lab: OpenAI
art: statement
description: Two joint statements appeared three days apart. I trace who signed each, what NIST said in between and what the dates tell us about migration.
source: https://www.anthropic.com/news/joint-statement-cryptography
source_name: Anthropic’s copy of the December 5 statement
references:
  - name: OpenAI’s copy of the December 5 statement
    url: https://openai.com/index/joint-statement-recent-advances-cryptography/
  - name: The nine companies’ December 2 statement
    url: https://openai.com/index/joint-statement-post-quantum-cryptography/
  - name: NIST’s December 3 statement
    url: https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security
  - name: US Government Accountability Office · Scope and methodology
    url: https://files.gao.gov/reports/GAO-27-108740/index.html
updates:
  - date: "2026-12-21"
    title: A report on federal readiness
    text: The U.S.–China Economic and Security Review Commission cites earlier GAO fieldwork in calling for faster migration. This is policy context for the statement.
    source: U.S.–China Economic and Security Review Commission
    url: https://www.uscc.gov/research/threats-americas-encrypted-data-china-ai-and-quantum-computing
  - date: "2026-12-05"
    title: The two labs describe separate disclosures
    text: Both labs publish their joint account. They withhold exact discovery dates and describe restrictions on access to the findings.
    source: Anthropic and OpenAI
    url: https://www.anthropic.com/news/joint-statement-cryptography
  - date: "2026-12-03"
    title: NIST states its position
    text: NIST reiterates its confidence in its post-quantum standards and prioritizes critical systems for migration.
    source: NIST
    url: https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security
  - date: "2026-12-02"
    title: Nine companies endorse faster migration
    text: Anthropic and OpenAI join seven other companies in supporting the US government’s guidance.
    source: Joint industry statement
    url: https://openai.com/index/joint-statement-post-quantum-cryptography/
---

## Summary {#summary}

There are **two joint statements** here. On December 2, nine companies endorsed a faster transition to post-quantum cryptography. On December 5, [Anthropic]({{ page.source }}) and [OpenAI](https://openai.com/index/joint-statement-recent-advances-cryptography/) published a joint account of their own disclosures. The labs say they worked separately and shared findings with the US government. They leave the exact discovery dates and methods private.

I count the two December 5 posts as one source. Seeing each lab put its name to the account matters for attribution. It gives me no independent evaluation of the underlying research.

## What I Expected {#expected}

I expected a coordinated public statement to leave some questions unanswered. The more useful question for me was whether it changed the standards an organization had been asked to adopt. To answer that, I went back to what each institution actually published.

| Record | Whose position does it establish? |
| --- | --- |
| [December 2](https://openai.com/index/joint-statement-post-quantum-cryptography/) | Nine companies support the US government’s migration guidance. |
| [December 3](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security) | NIST stands behind its post-quantum standards and urges organizations to prioritize critical systems. |
| [December 5]({{ page.source }}) | The two labs describe how they handled disclosures and restricted access. |

## What Caught My Attention {#interesting}

NIST published its position **before** the two labs issued their account. The agency explicitly refers to research reported by Anthropic. I would be careful about extending that attribution to every finding discussed by either lab, especially work published later in December.

A more concrete example comes from the [NSA guidance for national security systems](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/). It singles out firmware signatures and hardware roots of trust. A system I buy today may have a longer service life than the mechanism I rely on to update it. That makes the update policy a procurement question.

## What Surprised Me {#surprised}

The [December 21 Commission report](https://www.uscc.gov/research/threats-americas-encrypted-data-china-ai-and-quantum-computing) cites a review of 24 federal agencies. None had fully addressed all three preparation practices. The [GAO report](https://files.gao.gov/reports/GAO-27-108740/index.html) appeared publicly in October 2026, but the audit ran from February 2024 through **September 2025**. That is over a year before the statement. I cannot use it to measure how agencies responded in December.

## What I Would Check {#checks}

For any later paper said to be part of this disclosure, I would look for an explicit link from an author or agency. Publication dates alone cannot establish that connection.

For a migration claim, I would ask for a dated inventory, a responsible owner and a test record for one named system. A test that covers firmware updates would tell me much more about that system’s readiness than another endorsement of the transition.
