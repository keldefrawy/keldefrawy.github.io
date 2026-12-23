---
layout: brief
title: OpenAI Releases 722 Mathematics Manuscripts
date: 2026-10-06
lab: OpenAI
art: library
automata_example: true
description: The first release groups the papers into 372 families. I started with a question about finite automata. Can rereading a string make up for limited memory?
source: https://openai.com/index/sharing-ai-progress-in-mathematics/
source_name: OpenAI’s October 6 announcement
references:
  - name: Table of contents at launch
    url: https://github.com/openai/math/blob/adc7f1241b42e322a6451854ab7e4b4c146bf78a/CONTENTS.md
  - name: Family 129 · Automata and state complexity
    url: https://github.com/openai/math/blob/main/lean/docs/129.md
updates:
  - date: "2026-12-22"
    title: Four letters suffice in a follow-up
    text: Anthropic’s Note 166 credits the earlier argument and reports an exponential state bound with the alphabet held to four letters.
    url: https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000166-sakoda-sipser-one-way-liveness/README.md
    source: Anthropic · Note 166
  - date: "2026-10-15"
    title: Funding for assessment and follow-up work
    text: The Simons Foundation, Anthropic and OpenAI announced a combined $15 million in funding and resources for workshops and other efforts to evaluate and build on AI-assisted mathematics.
    url: https://www.simonsfoundation.org/news/simons-foundation-launches-15m-effort-to-help-mathematicians-navigate-ai-era/
    source: Simons Foundation
  - date: "2026-10-07"
    title: First revision log
    text: OpenAI recorded three withdrawals and revisions to 14 other manuscripts. The catalog then listed 719 manuscripts.
    url: https://github.com/openai/math/blob/fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb/history.md#october-7-2026
    source: OpenAI · Revision history
  - date: "2026-10-06"
    title: OpenAI publishes its mathematics collection
    text: The initial catalog grouped 722 manuscripts into 372 result families.
    url: https://github.com/openai/math/blob/adc7f1241b42e322a6451854ab7e4b4c146bf78a/CONTENTS.md
    source: OpenAI · Launch catalog
---

## Summary {#summary}

I’m starting this timeline on [October 6](https://openai.com/index/sharing-ai-progress-in-mathematics/), when OpenAI made the collection public. Some manuscripts carry earlier dates. The [launch catalog](https://github.com/openai/math/blob/adc7f1241b42e322a6451854ab7e4b4c146bf78a/CONTENTS.md) groups 722 manuscripts into 372 families. I picked one where I could explain the question with a few dots and lines.

Can rereading a string replace guessing? In [family 129](https://github.com/openai/math/blob/main/lean/docs/129.md), OpenAI describes a task that a machine with *n* states can solve by guessing as it reads forward. The authors report that a deterministic machine needs exponentially many states in *n* for the same task, even when it can reread the input.

## What I Expected {#expected}

When I reach a dead end in a maze, I can go back and try another route. I’d expect a machine that can reread the input to have a similar advantage. Then I have to account for how it remembers which routes it already tried.

A **two-way deterministic automaton** can move back and forth as often as it likes. Its current state and the symbol under its head determine its next move. A **one-way nondeterministic automaton** reads only forward but may have several possible moves. It accepts if any sequence of choices succeeds.

## What Caught My Attention {#interesting}

In the problem called *one-way liveness*, each letter describes the connections between two columns of dots. A word is accepted if some path crosses all the columns. In this example, try taking the lower horizontal line through the middle of **ABA**. That choice fails even though the word is accepted.

{% include automata-example.html %}

With *h* rows, a machine that guesses a path can remember its current row. A deterministic machine reading forward can keep track of every row still reachable. With ten rows I can use ten bits, one per row. That gives me 2<sup>10</sup> = 1,024 possible states, including one for the empty set. That’s the cost of one design. A lower bound has to cover **every** design, including those that go back and read again.

## What Surprised Me {#surprised}

I’d overlooked how much information one letter can carry. With ten rows there are 100 possible connections between consecutive columns. If every combination is allowed, a single letter can specify 100 yes-or-no choices.

| Study of one-way liveness | Two-way deterministic states required | Scope |
| --- | --- | --- |
| [Adeogun and Kapoutsis](https://arxiv.org/abs/2602.24279) | At least quadratic in the number of rows | General one-way liveness |
| [OpenAI, family 129](https://github.com/openai/math/blob/main/lean/docs/129.md) | At least exponential in the number of rows | The alphabet can grow with the graph |
| [Anthropic, Note 166](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000166-sakoda-sipser-one-way-liveness/README.md) | At least exponential in the number of rows | The alphabet stays at four letters |

[Note 166 in Anthropic’s later collection]({{ '/frontier-drops/anthropic-crypto-notes/#note-166' | relative_url }}) credits OpenAI’s argument. Its four letters let a word swap two rows, rotate the rows, add a connection or break one. I find this version useful because the number of choices per letter stays constant as the graph grows.

## What I Would Check {#checks}

I’d check the length of the words the proof uses. Four letters can still spell arbitrarily long words. Note 166 explains why its argument leaves open what happens when the length is bounded by a fixed polynomial in the number of rows. A superpolynomial lower bound in that restricted setting would separate deterministic and nondeterministic logarithmic space (L and NL).

I’d also check which paper a follow-up extends. [Paradigma’s November analysis](https://paradigma.inc/blog/field-scale-research/#write-up-03) sharpens the bound in family 129’s companion paper on recognizing the opposite answer. [OpenAI’s October 7 revision log]({{ '/frontier-drops/openai-math-revisions/' | relative_url }}) shows why I track those relationships across the collection.
