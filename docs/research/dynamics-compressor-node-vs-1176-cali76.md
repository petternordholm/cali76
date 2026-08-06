# DynamicsCompressorNode vs 1176 / Cali76 Compact Bass — facts

Research date: 2026-08-06  
Scope: Browser Web Audio API `DynamicsCompressorNode` limitations relevant to simulating an 1176-style / Cali76 bass compressor. Facts only; no architecture recommendations.

## 1. Sidechain high-pass filter (detector path only)

- **No.** The Web Audio API states that `DynamicsCompressorNode` has `numberOfInputs` = **1** and that **“Side-chaining is not supported.”**  
  Source: [Web Audio API § DynamicsCompressorNode](https://webaudio.github.io/web-audio-api/#DynamicsCompressorNode) (Processing characteristics).

- MDN documents the node as having **exactly one input and one output**. There is no sidechain input, detector-path filter parameter, or separate control-signal connection.  
  Source: [MDN: DynamicsCompressorNode](https://developer.mozilla.org/en-US/docs/Web/API/DynamicsCompressorNode).

- Spec-internal processing graph routes the **same** `input` to both the delayed audio path and the envelope/detector path:

  ```
  input → DelayNode(0.006) → GainNode → output
  input → EnvelopeFollower → gain.gain
  ```

  There is no separate filtered detector branch in the specified model.  
  Source: [Web Audio API § DynamicsCompressorNode Processing](https://webaudio.github.io/web-audio-api/#DynamicsCompressorNode).

- A second (sidechain) input was proposed historically and **not shipped in v1**; the WG closed the issue as deferred to Web Audio API v2.  
  Source: [WebAudio/web-audio-api#246](https://github.com/WebAudio/web-audio-api/issues/246) (closed 2019-09-17; “Addressed by … V2”).

- By contrast, Origin Effects documents that the Cali76 Compact Bass HPF is a **variable high-pass filter on the compressor’s sidechain only**: the audible signal path stays full-range; compression gain still applies to the whole signal (not multiband).  
  Source: [Origin Effects Tech Tips — Cali76 Compact Bass HPF](https://origineffects.com/2021/10/15/cali76-compact-bass-hpf-control-why-it-works/); [Cali76 Compact Bass manual (PDF)](https://origineffects.com/wp-content/uploads/2016/05/Origin-Effects-Cali76-Compact-Bass-Manual.pdf).

## 2. Attack / release ranges (`DynamicsCompressorNode`)

| Parameter | Min   | Max   | Default           | Definition                                           |
| --------- | ----- | ----- | ----------------- | ---------------------------------------------------- |
| `attack`  | `0` s | `1` s | `0.003` s (3 ms)  | Time (seconds) to **reduce** the gain by **10 dB**   |
| `release` | `0` s | `1` s | `0.25` s (250 ms) | Time (seconds) to **increase** the gain by **10 dB** |

Sources:

- [Web Audio API — `attack` / `release` AudioParam tables](https://webaudio.github.io/web-audio-api/#DynamicsCompressorNode)
- [MDN: DynamicsCompressorNode.attack](https://developer.mozilla.org/en-US/docs/Web/API/DynamicsCompressorNode/attack)
- [MDN: DynamicsCompressorNode.release](https://developer.mozilla.org/en-US/docs/Web/API/DynamicsCompressorNode/release)

Both are **`k-rate`** parameters (cannot be switched to `a-rate`).  
Source: [Web Audio API § AudioParam automationRate constraints](https://webaudio.github.io/web-audio-api/#dom-audioparam-automationrate).

## 3. Documented sonic / behavioral differences vs FET / 1176 (bass-relevant)

### DynamicsCompressorNode (spec)

- **Fixed look-ahead / pre-delay of 6 ms** on the audio path (`DelayNode` with `delayTime: 0.006`). The node has **tail-time** due to this look-ahead.  
  Source: [Web Audio API § DynamicsCompressorNode](https://webaudio.github.io/web-audio-api/#DynamicsCompressorNode).

- **Automatic makeup gain** is applied: a fixed gain that depends only on `ratio`, `knee`, and `threshold` (not on the instantaneous input). Intent: keep output level comparable to input.  
  Source: same Processing section.

- Default **soft knee** of **30 dB** (range 0–40). Knee 0 is defined as hard-knee. Soft-knee curve shape between threshold and knee-end is **implementation-chosen** (must be continuous and monotonically increasing).  
  Sources: [Web Audio API](https://webaudio.github.io/web-audio-api/#DynamicsCompressorNode); [MDN: knee](https://developer.mozilla.org/en-US/docs/Web/API/DynamicsCompressorNode/knee).

- Envelope attack/release curve **shapes** are partly **user-agent-defined** (must respect monotonicity constraints); adaptive release is explicitly allowed.  
  Source: [Web Audio API — Computing the envelope rate / detector curve](https://webaudio.github.io/web-audio-api/#DynamicsCompressorNode).

- `ratio` range is **1–20** (default 12).  
  Source: [MDN: ratio](https://developer.mozilla.org/en-US/docs/Web/API/DynamicsCompressorNode/ratio); Web Audio API.

- `threshold` is an explicit parameter (−100 to 0 dB, default −24).  
  Source: [MDN: threshold](https://developer.mozilla.org/en-US/docs/Web/API/DynamicsCompressorNode/threshold).

### 1176 / UA FET (manufacturer docs)

- Attack: **20 µs to 800 µs**. Release: **50 ms to 1100 ms (1.1 s)**. Clockwise = faster (opposite of many other compressors).  
  Source: [UA 1176LN manual (PDF)](https://media.uaudio.com/assetlibrary/1/1/1176ln_manual.pdf); [UA 1176 Classic FET Compressor Manual](https://help.uaudio.com/hc/en-us/articles/34530260482324-1176-Classic-FET-Compressor-Manual).

- **Input** sets both drive into the circuit **and** effective threshold (no separate threshold knob). Output is makeup.  
  Source: UA 1176LN manual (controls section).

- Ratios are discrete **4:1, 8:1, 12:1, 20:1**; higher ratios also raise threshold.  
  Source: UA 1176LN manual.

- **All-Button** mode: distortion increases; lag on attack of initial transients; bias points change (attack/release change); ratio described as somewhere between 12:1 and 20:1.  
  Source: UA 1176LN manual; UA help article above.

- UA product copy: FET gain-reduction element; Class A output / transformer character; attack times among the fastest offered by analog compressors.  
  Source: [UA 1176LN product page](https://www.uaudio.com/products/1176ln-classic-limiting-amplifier).

### Cali76 Compact Bass (Origin Effects)

- Described as **1176-style / UREI 1176-inspired discrete FET** compression with **Dry Blend** and **sidechain HPF**.  
  Sources: [Origin Effects Compact Bass manual](https://origineffects.com/wp-content/uploads/2016/05/Origin-Effects-Cali76-Compact-Bass-Manual.pdf); [HPF Tech Tips](https://origineffects.com/2021/10/15/cali76-compact-bass-hpf-control-why-it-works/).

- Official statement: low-frequency energy in bass can cause the compressor to treat the whole signal as “loud”; sidechain HPF lets the detector ignore that LF so dynamics track playing articulation while **output remains full-range**.  
  Source: Origin Effects HPF Tech Tips (linked above).

### Quantitative timing mismatch (same units)

| Timing                 | DynamicsCompressorNode                       | Classic 1176 (UA)                                                             |
| ---------------------- | -------------------------------------------- | ----------------------------------------------------------------------------- |
| Fastest attack (param) | `0` s, defined as **10 dB gain change** time | **20 µs** “time to respond / begin GR”                                        |
| Slowest attack         | **1 s** (10 dB)                              | **800 µs**                                                                    |
| Fastest release        | `0` s (10 dB)                                | **50 ms**                                                                     |
| Slowest release        | **1 s** (10 dB)                              | **1100 ms**                                                                   |
| Look-ahead             | Fixed **6 ms**                               | Not specified as a digital look-ahead in UA manuals (analog FET peak limiter) |

Sources: Web Audio API + UA 1176LN manual (cited above).

## Related parameter ranges (context)

| Param       | Range       | Default | Source              |
| ----------- | ----------- | ------- | ------------------- |
| `threshold` | −100 … 0 dB | −24     | MDN / Web Audio API |
| `knee`      | 0 … 40 dB   | 30      | MDN / Web Audio API |
| `ratio`     | 1 … 20      | 12      | MDN / Web Audio API |
