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
---

I’m starting this timeline with the public release of OpenAI’s math repository. Some of the manuscripts carry earlier dates. I use the day readers could first examine the collection together.

## Can Rereading Replace Guessing?

Imagine a machine reading a string with only a finite set of states to remember what it has seen. A **two-way deterministic automaton** can move back and forth as often as it likes. Its current state and the symbol under its head determine the next move. A **one-way nondeterministic automaton** reads only forward but may have several possible moves. It accepts if any path succeeds.

How many states does the first machine need to recognize the same strings as the second? OpenAI’s family 129 reports examples where the number of states needed grows exponentially in the number of states of the one-way machine. The alphabet grows with the machine.

I’d read this alongside [Note 166 in Anthropic’s later collection]({{ '/frontier-drops/anthropic-crypto-notes/#note-166' | relative_url }}). Picture columns of dots. Each letter tells you which dots connect to the next column. A word is accepted if some path runs from the first column to the last. The manuscript credits the earlier argument and reports an exponential gap using just four letters.

{% include automata-example.html %}

The repository groups related papers into families. [OpenAI’s October 7 revision log]({{ '/frontier-drops/openai-math-revisions/' | relative_url }}) shows why I also track which papers depend on a shared argument.
