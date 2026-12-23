---
layout: brief
title: What FlashProve Can Keep Private
date: 2026-12-17
lab: Anthropic
art: private
description: The December update lets a provider hide the exact model architecture. What can a verifier still learn from the proof and the reply?
source: https://www.anthropic.com/research/progress-on-flashprove
source_name: Anthropic’s December FlashProve update
references:
  - name: Original FlashProve announcement
    url: https://www.anthropic.com/research/provable-inference
---

In the [November prototype]({{ '/frontier-drops/flashprove/' | relative_url }}), the verifier knew the model architecture. The December update adds an option to publish a **class** of architectures. The verifier sees the allowed types of layers and upper bounds on their number and width. The provider can keep the exact layers and dimensions private within that class.

The privacy claim covers the commitment and the proof. The text of a reply, a score or even the time a request takes might still reveal information about the model.

## What Else Can the Proof Cover?

The authors demonstrate how to include a safeguard in the computation, using placeholder checks. A provider can commit to a specified check and supply evidence that it ran on a request and reply. Establishing that it actually prevented delivery of an answer would require separate evidence.

I would ask two questions separately. Did the specified check run? And was it the right check for this application? The first is about the execution of a program. The second requires an evaluation of its behavior.

The authors also describe a bound on how closely the reply agrees with recomputation. Even a close match on one answer leaves open which model actually served that request. Anthropic calls this a research prototype. I haven’t reproduced the performance measurements.
