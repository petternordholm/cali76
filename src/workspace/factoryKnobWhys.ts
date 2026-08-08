import type { KnobSettings } from '@/domain/types'

export type KnobKey = keyof KnobSettings

export type KnobWhyMap = Record<KnobKey, string>

export const KNOB_LABELS: Record<KnobKey, string> = {
  dry: 'DRY',
  out: 'OUT',
  inKnob: 'IN',
  ratio: 'RATIO',
  attRel: 'ATT/REL',
  hpf: 'HPF',
}

export const KNOB_ORDER: KnobKey[] = ['dry', 'out', 'inKnob', 'ratio', 'attRel', 'hpf']

/** Per-preset, per-knob educational copy: why that Clock Position sits there on your pedal. */
export const FACTORY_KNOB_WHYS: Record<string, KnobWhyMap> = {
  'factory-dynamic-control': {
    dry: 'Fully wet — the compressed path carries the leveled tone without parallel dry.',
    out: 'Extra makeup so the moderate IN still sits at a strong stage level.',
    inKnob: 'Gentle IN — only the peaks kiss the FET for natural balancing.',
    ratio: 'Stronger ratio with gentle IN — peaks even out while quieter notes stay open.',
    attRel: 'Slightly fast attack / slow release — catch early and hold for smooth leveling.',
    hpf: 'Medium HPF so lower-string dynamics still drive the sidechain honestly.',
  },
  'factory-percussive-lively': {
    dry: 'Fully wet so attack shaping comes from the compressor, not a dry blend.',
    out: 'Noon makeup — match bypass while the envelope does the work.',
    inKnob: 'Enough IN for consistent grab without flattening every note.',
    ratio: 'Minimum ratio — accent the front of the note without heavy squash.',
    attRel:
      'Max S/F — slow attack lets the transient through; fast release recovers between notes.',
    hpf: 'Max HPF — lows breathe while pick/slap attack triggers compression.',
  },
  'factory-jamerson-motown-classic': {
    dry: 'Near-unity parallel dry — Motown warmth from the FET with natural note dynamics still in the mix.',
    out: 'Noon makeup keeps the compressed tone at a natural stage level.',
    inKnob: 'A gentle kiss of drive so the FET works without choking Motown dynamics.',
    ratio: 'Mild ratio for musical leveling, not brickwall squash.',
    attRel: 'Fast attack / slow release — smooth sustain for fingerstyle Motown lines.',
    hpf: 'Mild sidechain HPF so the lows still trigger compression, not just the mids.',
  },
  'factory-thunder-thumbs-slap': {
    dry: 'Plenty of parallel dry so slap attack stays sharp through the compressor.',
    out: 'Slight boost to push the slap into the amp without burying the dry click.',
    inKnob: 'Hotter input so pops and thumps hit the FET hard for punch.',
    ratio: 'Aggressive ratio to clamp slap peaks and even the groove.',
    attRel: 'Slow attack / fast release — lets the transient through, then snaps shut.',
    hpf: 'Higher HPF so low thumps don’t over-trigger; mids drive the compression.',
  },
  'factory-jaco-bridge-pickup-growl': {
    dry: 'A solid parallel-dry blend so bridge growl stays articulate, not mushy.',
    out: 'Unity-ish out — the growl comes from the pickup and ratio, not makeup gain.',
    inKnob: 'Enough IN to wake the FET on fingerstyle peaks without flattening touch.',
    ratio: 'Balanced noon ratio — control the growl without killing dynamics.',
    attRel: 'Slightly slow attack so the front of the note still speaks.',
    hpf: 'Noon HPF — full-band sidechain for even fingerstyle leveling.',
  },
  'factory-modern-high-gain-rock-pick': {
    dry: 'Wet-leaning blend so the compressor does the heavy leveling into a driven amp.',
    out: 'Extra OUT to hit a high-gain amp front-end with authority.',
    inKnob: 'Hot IN — pick attacks slam the FET for aggressive modern squash.',
    ratio: 'High ratio to glue picked rock lines and tame pick spikes.',
    attRel: 'Slow-ish attack / faster release — punch first, then clamp.',
    hpf: 'Raised HPF so low-end energy doesn’t pump the driven amp.',
  },
  'factory-reggae-dub-deep-sub': {
    dry: 'Dry-leaning past noon — sustain from the compressor, enough dry so the sub note stays present.',
    out: 'Slightly backed-off OUT so the sub sits under the riddim, not on top.',
    inKnob: 'Moderate IN — enough compression for sustain without choking the fundamental.',
    ratio: 'Gentle ratio for long, musical leveling of dub bass notes.',
    attRel: 'Fast attack / slow release — grab early and hold the sub swell.',
    hpf: 'Lower HPF so the deep fundamentals still drive the sidechain.',
  },
  'factory-studio-clean-leveling': {
    dry: '50/50-ish blend for transparent parallel leveling on clean tracks.',
    out: 'Noon out — match the compressed path to the dry path in the DAW.',
    inKnob: 'Gentle IN for soft leveling without changing the bass’s character.',
    ratio: 'Light ratio — studio polish, not an effect.',
    attRel: 'Balanced ATT/REL for even, invisible gain reduction.',
    hpf: 'Slight HPF so lows don’t make the compressor over-eager.',
  },
}

export function knobWhysForPreset(presetId: string | null): KnobWhyMap | null {
  if (!presetId) return null
  return FACTORY_KNOB_WHYS[presetId] ?? null
}
