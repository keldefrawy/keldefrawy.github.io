---
layout: brief
title: Checking a Model’s Reply with FlashProve
date: 2026-11-02
lab: Anthropic
art: inference
description: If two models would give me the same answer, what can a proof tell me about the service that replied?
source: https://www.anthropic.com/research/provable-inference
source_name: Anthropic’s November experiment and verifier measurements
references:
  - name: FlashProve’s November specification and code
    url: https://github.com/anthropics/FlashProve/tree/9e2bdd8ff5bf9c62f18263d7dac189b0400b260c
  - name: United Nations University on potential uses for evaluators
    url: https://c3.unu.edu/blog/provable-inference-which-ai-model-answered
  - name: Anthropic’s revised comparison with November
    url: https://www.anthropic.com/research/progress-on-flashprove
updates:
  - date: "2026-12-17"
    title: Anthropic revisits its November baseline
    text: A faster high-load configuration for the comparison system raises the original cost ratio from about 95 to 170. The new experiment also changes what each proof checks.
    source: Anthropic, Section 2
    url: https://www.anthropic.com/research/progress-on-flashprove
  - date: "2026-11-06"
    title: An evaluator’s use case
    text: United Nations University discusses how a customer could use a proof to check work done through a third party. The distinction between consistency and attribution matters here.
    source: United Nations University
    url: https://c3.unu.edu/blog/provable-inference-which-ai-model-answered
  - date: "2026-11-02"
    title: First FlashProve release
    text: Anthropic publishes its specification, implementation, Lean material and measurements for Llama 4 Maverick.
    source: Anthropic
    url: https://www.anthropic.com/research/provable-inference
---

## Summary {#summary}

Suppose I evaluate a model before release and later query a service selling access to it. What evidence can I ask for that ties the reply to the model I evaluated?

In [Anthropic’s November experiment]({{ page.source }}), the provider first publishes a commitment, a value that binds it to a particular set of model weights. It can later prove which token this model would choose after a given prefix if it always took the highest score. I can check the proof on a CPU while the weights stay private. The architecture is public.

## What I Expected {#expected}

I expected the proof to be generated while the model was answering. That would put proving time directly in the path of every request. Instead, the provider can reply first and recompute selected positions later. Once I know the text, I can supply the exact tokens preceding the position I want checked.

This makes an audit easier to schedule. It also changes the question I can ask about the past.

## What Caught My Attention {#interesting}

Imagine asking two services to complete “The capital of France is …”. Suppose both would pick the same next token. A valid proof for either model is compatible with that observation. Even a perfectly checked calculation cannot distinguish the two histories from that token alone.

| Question | Evidence I would need |
| --- | --- |
| Would the committed model choose this token? | The prefix, token, commitment and accepted proof for this computation. |
| Is this the model I evaluated? | A record of the commitment used in the evaluation, including the model version. |
| Which server handled this request? | A separate record tying the request to the serving system. |
| Is the answer true? | Evidence about the subject of the answer. |

The [United Nations University discussion](https://c3.unu.edu/blog/provable-inference-which-ai-model-answered) describes checking whether I got the model I paid for. I would use checks across many different prompts to build evidence of consistent behavior. A single matching completion carries very little information about identity.

## What Surprised Me {#surprised}

The unit behind **110 tokens per second** took me a second reading. In the published benchmark a request spans **1,024 tokens**, yet each proof checks **one** next-token choice. The prover processed 24 such windows in about 223 seconds. Dividing 24 × 1,024 by 223 gives about 110 input tokens processed per second. Dividing 223 by 24 gives **9.3 seconds of prover time per choice** on average for that batch. Checking each proof is a separate CPU step.

## What I Would Check {#checks}

I would start with the evaluator’s saved commitment, match it to the one supplied to the verifier, then identify the exact prefix and choice covered by each proof. For timing, I would record the batch size and separate the one-time model setup from proof generation and checking. Anthropic reports about 19 MB per proof and 21 seconds to check it on one CPU thread.

The [December experiment]({{ '/frontier-drops/flashprove-update/' | relative_url }}) changes the model representation, batching and the statement being checked. I would keep the two sets of measurements separate. I haven’t rerun the benchmarks.
