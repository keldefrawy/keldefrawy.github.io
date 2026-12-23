---
layout: brief
title: Checking a Model’s Reply with FlashProve
date: 2026-11-02
lab: Anthropic
art: inference
description: Would the model I requested produce the tokens I’m checking? Anthropic’s prototype lets me test that claim without seeing the model weights.
source: https://www.anthropic.com/research/provable-inference
source_name: Anthropic’s introduction to provable inference
references:
  - name: United Nations University on the limits of provable inference
    url: https://c3.unu.edu/blog/provable-inference-which-ai-model-answered
---

Suppose I send the same prompt to two services advertising the same model. Even identical replies would tell me very little about what ran on either server.

Anthropic introduced FlashProve as a research prototype for proving statements about inference. The provider first makes a cryptographic commitment to a model. In the November version, it can supply a proof that the committed integer model would choose the tokens submitted for checking if it always picked the highest-scoring token.

The provider can generate this proof after sending the reply. If two models would give exactly the same answer, the proof alone can’t tell me which one handled my request.

## What Would I Learn?

The useful question for me is how the commitment is tied to the model I intended to use. If an evaluator tested one model and a service referred to a different commitment, I’d still need evidence connecting the two.

A separate question is whether the resulting answer is correct. A model can perform the specified computation faithfully and produce a false statement.

The [December update]({{ '/frontier-drops/flashprove-update/' | relative_url }}) changes what the provider needs to disclose about the model.
