---
title: Inside Anthropic’s crypto-notes
image:
  path: /assets/images/crypto-notes-share.png
  width: 1200
  height: 630
  alt: Inside Anthropic’s crypto-notes, with a map of research notes grouped by subject.
date: 2026-12-22 10:49:43 -0800
lab: Anthropic
source: https://github.com/anthropics/crypto-notes
snapshot: https://github.com/anthropics/crypto-notes/tree/a9d52cd52f439085d5bcb306a8c318cd258878e9
description: I mapped 222 research notes and chose four for a closer look. A second map compares the assumptions in 29 notes on public-key encryption.
lead: I used AI to map 222 numbered entries. I’ll start with eight reports discussed on NIST’s PQC Forum, then explain why I picked four notes for a closer look.
cover: crypto-notes.svg
cover_label: Explore Map
explorer: crypto_notes
updates:
  - date: "2026-12-22"
    title: A separate review of eight reports
    text: Markku-Juhani O. Saarinen summarizes five new reports and three revisions. His team assigns one Medium, five Low and two Informational ratings.
    source: Saarinen · NIST’s PQC Forum
    url: https://groups.google.com/a/list.nist.gov/g/pqc-forum/c/J3MTqp4WMww
    followup: true
  - date: "2026-12-22"
    title: Anthropic releases crypto-notes
    text: I use this snapshot as the reference for the map and the counts of folders, files and papers.
    source: Anthropic · December 22 snapshot
    url: https://github.com/anthropics/crypto-notes/tree/a9d52cd52f439085d5bcb306a8c318cd258878e9
---

<p class="authorship-note" role="note"><strong>A Note on Authorship.</strong> All 222 numbered READMEs say “By Claude.” Throughout this analysis, I use “the authors” as shorthand for the contributors to each note. The byline doesn’t tell me which models or agents were involved or whether people helped write or review the note.</p>

<nav class="essay-nav" aria-label="In This Article">
  <a href="#pqc-forum">PQC Forum</a>
  <a href="#analysis">Four Notes</a>
  <a href="#map">Interactive Map</a>
  <a href="{{ page.url | append: 'public-key-map/' | relative_url }}">29-Note Public-Key Map</a>
  <a href="#more-notes">Further Reading</a>
  <a href="#updates">Updates</a>
  <a href="#sources">Sources</a>
</nav>

<section class="forum-review" id="pqc-forum" aria-labelledby="forum-title">
  <div class="forum-overview">
    <div>
      <h2 id="forum-title">What I Took from the Analysis on NIST’s PQC Forum</h2>
      <p>I’d like to thank <strong>Markku-Juhani O. Saarinen</strong> for <a href="https://groups.google.com/a/list.nist.gov/d/msgid/pqc-forum/5a644508-f0d9-4501-a152-a0fd3086cacbn%40list.nist.gov">his analysis</a> of four signature candidates. His team rated one of eight reports Medium and reported no direct violation of the candidates’ stated technical security claims.</p>
    </div>
    <figure class="review-tally">
      <figcaption>Saarinen’s Team · 5 New Reports, 3 Revisions</figcaption>
      <div class="review-bar" aria-hidden="true"><span></span><span></span><span></span></div>
      <ul aria-label="Ratings for the eight reports">
        <li><strong>1</strong> Medium</li>
        <li><strong>5</strong> Low</li>
        <li><strong>2</strong> Informational</li>
      </ul>
    </figure>
  </div>
  <details>
    <summary>How I Read These Ratings</summary>
    <p>Saarinen’s post on NIST’s Post-Quantum Cryptography Forum covers four Round 3 signature candidates in the on-ramp process — FAEST, MQOM, QR-UOV and SDitH. The ratings come from his team. NIST hosts the discussion, and I haven’t independently verified their findings.</p>
    <p>I read the ratings as judgments about impact. The reports cover both design and implementation. A gap in a proof leaves a step to justify. A difference between prose and pseudocode can lead two careful readers to implement different procedures. For a particular product, I’d first check the version and interface the report covers.</p>
  </details>
</section>

<div id="analysis" class="picks-heading">
  <h2 id="readings-heading">Four Notes for a First Reading</h2>
  <p class="review-scope">This is a preliminary analysis. I chose two papers and two technical reports to illustrate how assumptions affect what a result says.</p>
  <details>
    <summary>Why These Four?</summary>
    <p>With AI assistance, I screened 222 numbered entries, including 212 PDFs across 210 folders. For 35 entries I checked only attribution or scope. I haven’t independently verified the proofs.</p>
    <ul>
      <li><b>Construction.</b> I chose <a href="#read-18">018</a> because Figure 1 separates the proof from the encryption procedure. The paper derives a restricted form of obfuscation. In <a href="#read-33">033</a>, a restricted obfuscator is part of the starting assumption.</li>
      <li><b>Decidability.</b> I considered <a href="#read-191">191</a> on matrix products and <a href="#read-218">218</a> on covering a cube. I chose <a href="#read-192">192</a> because its first two pages put an undecidable problem next to a decidable case. The order of the variables matters.</li>
      <li><b>Specification.</b> <a href="#read-14">014</a> distinguishes evidence for a translation from proofs about that translation. <a href="#read-215">215</a> shows how dropping one condition changes a statement in a summary. The condition is present in the paper.</li>
      <li><b>Model.</b> I’d read <a href="#read-15">015</a> before interpreting the machine-code claims in <a href="#read-7">007</a>. The same model underlies five other projects, so the scope of its assumptions matters across the release.</li>
    </ul>
    <p><a href="#sources">Sources and Counting Method</a></p>
  </details>
</div>

{% include crypto-highlights.html %}

{% include crypto-explorer.html %}

<section class="more-readings" id="more-notes" tabindex="-1" aria-labelledby="more-title">
  <h2 id="more-title">Further Reading</h2>
  <div>
    {% for note in site.data.crypto_readings offset:4 %}
    <a href="#read-{{ note.id }}" data-read-note="{{ note.id }}"><span>Note {{ note.id | prepend: '00' | slice: -3, 3 }}</span>{{ note.title }} <b aria-hidden="true">→</b></a>
    {% endfor %}
  </div>
</section>

<div class="prose" markdown="1">

## Where Do Public Keys Come From? {#public-key-constructions}

The rule for one output bit in [Note 018](#read-18) fits on one line. The proof also needs an assumption about the full function. I ask the same question of [Note 023](#read-23) on block ciphers and [Note 073](#read-73) on learning theory. Which property does the construction require?

I grouped the **29 notes** the catalog tags as both public-key encryption and construction. In the first five groups I follow the starting assumption. In the sixth I look at how the goal changes.

[Compare the 29 Notes on a Separate Map]({{ page.url | append: 'public-key-map/' | relative_url }}) · [Show Them on the Full Map](#public-key-map)

{% include crypto-note-groups.html %}

## What I Counted {#how-big-is-this-release}

I expected that counting papers would give me a reasonable first estimate of the number of research projects. What surprised me was how much information even that simple count loses.

| Unit | Count | What the Number Means |
| --- | ---: | --- |
| Numbered folders | 222 | The starting points on the map, including one index |
| Folders with a PDF | 210 | Twelve entries have no PDF |
| PDF files | 212 | One folder has three PDFs |
| Catalog entries tagged as papers | 208 | A classification supplied by the catalog |
{: .release-counts }

I gave each folder one dot. File counts vary widely. [Note 001](#note-1) accounts for more than half the file paths in the numbered folders. The median is 97 paths per folder.

<figure class="comparison">
  <figcaption>Note 001’s Share of the Release</figcaption>
  <div><span>By Folder</span><strong>1 of 222</strong></div>
  <div class="track"><span style="width:0.45045%"></span></div>
  <div><span>By File Path</span><strong>110,162 of 192,966</strong></div>
  <div class="track"><span style="width:57.0888%"></span></div>
</figure>

I count **222 numbered folders and one guide**. A folder can hold several results, and [entry 017](#note-17) is itself an index. That’s why I use the folder count to describe the size of the collection.

## What I Look for in a Verification Claim {#what-does-a-verification-claim-cover}

I start with the statement submitted to the proof checker. For [Note 018](#read-18), the claim is conditional on a mathematical assumption. For [Note 007](#read-7), the claim connects specific machine code to a specification.

I follow two links from 007. [Note 014](#read-14) tells me how the authors represented the standard. [Note 015](#read-15) tells me how they modeled the processor. Both matter when I interpret what the proof says about a real machine.

## What I Would Check Next {#checks}

I’m still forming an opinion on [Note 192](#read-192). What caught my attention is the boundary between two questions about strings. The authors report undecidability for word equations with linear constraints on lengths, yet a restriction on the order of variables gives a decidable case. I would write down the exact conditions of each statement side by side before summarizing either one. A short description that omits the order condition could make them sound contradictory.

For future revisions I would also record which claim changed. A correction to a catalog summary, a new version of a paper and a change to a formal statement have different implications for a reader following the map.

{% include release-history.html %}

<details class="method" id="sources" markdown="1">
<summary>Sources and Counting Method</summary>

I used the [December 22 Git snapshot]({{ page.snapshot }}) to check the files. I matched all **212 PDFs** to that snapshot. [Note 006](#note-6) has three, 209 folders have one each and 12 have none. The catalog labels 208 folders as containing a paper.

With AI assistance, I screened all **222 numbered READMEs**. My additional reading varied by entry.

* **76** — I examined theorem statements or selected passages, including the examples and qualifications discussed here.
* **99** — I read the opening or part of the abstract.
* **35** — I checked only bibliographic details or the scope of the work.
* **12** — I consulted documentation or an index. These entries have no PDF.

I used AI to organize the material, draft the text and build the figures. I haven’t independently verified the proofs, assessed cryptographic hardness, established priority or rerun the Lean checks.

I counted every tracked file path in folders 000001 through 000222, including three symbolic links. I counted identical files at different paths separately and treated file extensions as lowercase.

The December 22 catalog supplied topics, summaries, evidence labels and relationships. It gives no commit ID. All 223 folder names match the snapshot. Six file totals differ, so I used Git counts throughout. I shortened titles for the map and simplified the timeline illustration.

I distinguish **578 catalog links** from **75 suggested reading steps**. Together they give 653 labels across 428 ordered pairs. A reading suggestion reflects an editorial choice.

For [Note 018](#read-18), I counted the numbered READMEs with a direct relative Markdown link to its README, counting each source once. I excluded the collection guide and links to folders or other files.

The authors describe the [collection](https://github.com/anthropics/crypto-notes#readme) as work in progress.

</details>
</div>

{% include crypto-reader.html %}
