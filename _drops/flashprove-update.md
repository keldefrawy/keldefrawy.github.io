---
layout: brief
title: What FlashProve Can Keep Private
date: 2026-12-17
lab: Anthropic
art: private
description: In December the provider can hide the model architecture. I compare the claims, the cost of longer requests and the evidence a safeguard actually ran.
source: https://www.anthropic.com/research/progress-on-flashprove
source_name: Anthropic’s December results, especially Sections 2 through 5
references:
  - name: Original FlashProve announcement
    url: https://www.anthropic.com/research/provable-inference
  - name: FlashProve research code and limitations
    url: https://github.com/anthropics/FlashProve
updates:
  - date: "2026-12-18"
    title: How the speed claim was reported
    text: Crypto Briefing leads with the improvement in throughput. The comparison depends on workload, batching and the statement being proved.
    source: Crypto Briefing
    url: https://cryptobriefing.com/anthropic-flashprove-update-provable-ai-inference/
  - date: "2026-12-17"
    title: Whole replies and private architectures
    text: Anthropic publishes the three variants and describes what a proof can say about a safeguard’s output.
    source: Anthropic
    url: https://www.anthropic.com/research/progress-on-flashprove
  - date: "2026-11-02"
    title: The original benchmark
    text: The earlier experiment used four-bit weights, one H100 and one proof per request.
    source: Anthropic
    url: https://www.anthropic.com/research/provable-inference
measurements:
  - mode: short
    length: 1k
    variants:
      - {label: "Public architecture · 10-bit", rate: 3680}
      - {label: "Hidden architecture · 12-bit", rate: 2900}
    note: One proof covers 344 requests in the public case and 288 in the hidden case.
  - mode: long
    length: 128k
    variants:
      - {label: "Public architecture · 10-bit", rate: 430}
      - {label: "Hidden architecture · 12-bit", rate: 321}
    note: Each proof covers a single request. The bars use the same scale as the 1k measurements.
---

## Summary {#summary}

In [November]({{ '/frontier-drops/flashprove/' | relative_url }}), I could ask which token a particular integer model would choose next. In [December]({{ page.source }}), I can give the verifier an entire exchange, including a reply sampled with a seed fixed in advance. The provider proves an upper bound on a score called DiFR that measures how closely the reply agrees with recomputation. The client can apply a threshold across several replies. An acceptable score can allow individual token differences.

That change matters to me as much as the speed improvement. For an audit, I would want to know both how the score was computed and what bound the evaluator decided to accept.

## What I Expected {#expected}

I expected the provider to keep hiding the weights. Hiding the architecture raises another question. How do I describe the computation to be checked if I cannot see the sequence of layers?

The provider publishes a **class of allowed models**. Imagine publishing which types of layers may appear and an upper bound on the number of layers. The commitment fixes a particular member of the class. The verifier can check that it belongs to the class while its exact depth stays private. The privacy guarantee concerns the proof and commitment. A reply or its timing can still tell me something about the model.

## What Caught My Attention {#interesting}

I would choose a variant by asking what information I can publish and what arithmetic I want the verifier to check.

| Variant | Public information | What I would watch |
| --- | --- | --- |
| Fast | Architecture and some weight statistics | The statistics can identify the model. |
| Architecture hiding | Allowed model class | This version also changes weight precision to 12 bits. |
| bf16 | Architecture | The weights retain their floating-point format. Rounding still differs from GPU inference. |

The safeguard demonstration raises a similar distinction. A proof can establish that a specified check returns a particular result on the exchange. Did the service act on that result before delivering a reply? That takes separate evidence. The examples in the repository use placeholder checks, so I also cannot infer how well a deployed classifier would work.

## What Surprised Me {#surprised}

Request length makes a much larger difference here than the gap between the two integer variants. Compare the same two rows of [Anthropic’s benchmark table]({{ page.source }}) at two lengths.

{% include flashprove-rates.html %}

At 1k tokens the hidden version processes about 79% as many tokens per second as the fast one. At 128k the fast version itself falls to about 12% of its 1k rate. Batch size and computation mode change with length, so these figures describe two workloads. They cannot isolate the cost of hiding the architecture.

## What I Would Check {#checks}

The [December 18 coverage](https://cryptobriefing.com/anthropic-flashprove-update-provable-ai-inference/) highlights a roughly thirtyfold improvement. I would first put the old and new experiments side by side. The new prover uses eight GPUs, reports throughput per GPU and shares proofs across short requests. The old experiment checked one greedy choice per proof.

For a service I would measure the time until **my** proof is available, including the wait to fill a batch. I would then repeat the measurement over a conversation, since earlier turns are proved again. Neither latency follows from the throughput in this chart. I haven’t reproduced the measurements.
