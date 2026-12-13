import type { AssetMetadata, Configuration, ImageAssetMetadata } from '../api/types'

import safe24Url from './assets/safe-24.glb?url'
import safe30Url from './assets/safe-30.glb?url'
import keypadUrl from './assets/keypad.glb?url'
import dialLockUrl from './assets/dial-lock.glb?url'
import barHandleUrl from './assets/bar-handle.glb?url'
import knobHandleUrl from './assets/knob-handle.glb?url'

// import render1Url from './assets/render-onyx-1.avif?url'
// import render2Url from './assets/render-onyx-2.avif?url'
// import render3Url from './assets/render-onyx-3.avif?url'
import cream1 from './assets/cream_1.png'
import cream2 from './assets/cream_2.png'
import cream3 from './assets/cream_3.png'

import orange1 from './assets/orange_1.png'
import orange2 from './assets/orange_2.png'
import orange3 from './assets/orange_3.png'

import green1 from './assets/green_1.png'
import green2 from './assets/green_2.png'

const BODY_24_ID = 'a0000000-0000-4000-8000-000000000001'
const BODY_30_ID = 'a0000000-0000-4000-8000-000000000002'
const KEYPAD_ID = 'b0000000-0000-4000-8000-000000000001'
const DIAL_LOCK_ID = 'b0000000-0000-4000-8000-000000000002'
const BAR_HANDLE_ID = 'c0000000-0000-4000-8000-000000000001'
const KNOB_HANDLE_ID = 'c0000000-0000-4000-8000-000000000002'

export const demoAssetMetadata: AssetMetadata[] = [
  {
    id: BODY_24_ID,
    hash: 'demo-safe-24',
    storageKey: safe24Url,
    mime: 'model/gltf-binary',
    type: 'model',
    size: 0,
    category: 'Body',
    displayName: '24" Safe',
  },
  {
    id: BODY_30_ID,
    hash: 'demo-safe-30',
    storageKey: safe30Url,
    mime: 'model/gltf-binary',
    type: 'model',
    size: 0,
    category: 'Body',
    displayName: '30" Safe',
  },
  {
    id: KEYPAD_ID,
    hash: 'demo-keypad',
    storageKey: keypadUrl,
    mime: 'model/gltf-binary',
    type: 'model',
    size: 0,
    category: 'Entry',
    displayName: 'Keypad',
  },
  {
    id: DIAL_LOCK_ID,
    hash: 'demo-dial-lock',
    storageKey: dialLockUrl,
    mime: 'model/gltf-binary',
    type: 'model',
    size: 0,
    category: 'Entry',
    displayName: 'Dial Lock',
  },
  {
    id: BAR_HANDLE_ID,
    hash: 'demo-bar-handle',
    storageKey: barHandleUrl,
    mime: 'model/gltf-binary',
    type: 'model',
    size: 0,
    category: 'Handle',
    displayName: 'Bar Handle',
  },
  {
    id: KNOB_HANDLE_ID,
    hash: 'demo-knob-handle',
    storageKey: knobHandleUrl,
    mime: 'model/gltf-binary',
    type: 'model',
    size: 0,
    category: 'Handle',
    displayName: 'Knob Handle',
  },
]

const configuration = (
  id: string,
  modelNumber: string,
  body: string,
  entry: string,
  handle: string,
): Configuration => ({
  id,
  modelNumber,
  signature: [body, entry, handle],
})

export const demoConfigurations: Configuration[] = [
  configuration(
    'd0000000-0000-4000-8000-000000000001',
    'DEMO-24-KEYPAD-BAR',
    BODY_24_ID,
    KEYPAD_ID,
    BAR_HANDLE_ID,
  ),
  configuration(
    'd0000000-0000-4000-8000-000000000002',
    'DEMO-24-KEYPAD-KNOB',
    BODY_24_ID,
    KEYPAD_ID,
    KNOB_HANDLE_ID,
  ),
  configuration(
    'd0000000-0000-4000-8000-000000000003',
    'DEMO-24-DIAL-BAR',
    BODY_24_ID,
    DIAL_LOCK_ID,
    BAR_HANDLE_ID,
  ),
  configuration(
    'd0000000-0000-4000-8000-000000000004',
    'DEMO-24-DIAL-KNOB',
    BODY_24_ID,
    DIAL_LOCK_ID,
    KNOB_HANDLE_ID,
  ),
  configuration(
    'd0000000-0000-4000-8000-000000000005',
    'DEMO-30-KEYPAD-BAR',
    BODY_30_ID,
    KEYPAD_ID,
    BAR_HANDLE_ID,
  ),
  configuration(
    'd0000000-0000-4000-8000-000000000006',
    'DEMO-30-KEYPAD-KNOB',
    BODY_30_ID,
    KEYPAD_ID,
    KNOB_HANDLE_ID,
  ),
  configuration(
    'd0000000-0000-4000-8000-000000000007',
    'DEMO-30-DIAL-BAR',
    BODY_30_ID,
    DIAL_LOCK_ID,
    BAR_HANDLE_ID,
  ),
  configuration(
    'd0000000-0000-4000-8000-000000000008',
    'DEMO-30-DIAL-KNOB',
    BODY_30_ID,
    DIAL_LOCK_ID,
    KNOB_HANDLE_ID,
  ),
]

type DemoImage = {
  src: string
  width: number
  height: number
}

// ---------------------------------------------------------------------------
// Render finish assignment
// ---------------------------------------------------------------------------
// A render only appears when the active Body, Entry, and Handle finishes all
// match the finish combination shown in that render set.
//
// Finish names come from `src/constants/colorVariants.ts`:
//   body:   'Sage Whisper' | 'Buttercream' | 'Terracotta Kiss' | 'Midnight Moss'
//   entry:  'Tomato Pop' | 'Apricot Glow' | 'Berry Jam'
//   handle: 'Sea Glass' | 'Deep Tide'

type DemoFinishes = NonNullable<ImageAssetMetadata['finishes']>

const creamFinishes: DemoFinishes = {
  body: 'Buttercream',
  entry: 'Berry Jam',
  handle: 'Deep Tide',
}

const orangeFinishes: DemoFinishes = {
  body: 'Terracotta Kiss',
  entry: 'Apricot Glow',
  handle: 'Sea Glass',
}

const greenFinishes: DemoFinishes = {
  body: 'Sage Whisper',
  entry: 'Tomato Pop',
  handle: 'Sea Glass',
}

let imageId = 0
const image = (
  configurationId: string,
  asset: DemoImage,
  finishes: DemoFinishes,
): ImageAssetMetadata => {
  imageId += 1
  return {
    id: `e0000000-0000-4000-8000-${String(imageId).padStart(12, '0')}`,
    hash: `demo-render-${imageId}`,
    storageKey: asset.src,
    mime: 'image/png',
    format: 'png',
    size: 0,
    height: asset.height,
    width: asset.width,
    hasAlpha: true,
    configurationId,
    finishes,
  }
}

const images = (
  configurationId: string,
  assets: DemoImage[],
  finishes: DemoFinishes,
): ImageAssetMetadata[] =>
  assets.map((asset) => image(configurationId, asset, finishes))

const creamImages: DemoImage[] = [
  { src: cream1, width: 966, height: 936 },
  { src: cream2, width: 966, height: 936 },
  { src: cream3, width: 772, height: 868 },
]

const orangeImages: DemoImage[] = [
  { src: orange1, width: 826, height: 944 },
  { src: orange2, width: 826, height: 944 },
  { src: orange3, width: 1160, height: 920 },
]

const greenImages: DemoImage[] = [
  { src: green1, width: 894, height: 950 },
  { src: green2, width: 882, height: 902 },
]

// Each render set is only valid for its exact part + finish combination.
// Configurations and finishes without an assigned render set show the
// "no renders" state.
export const demoImageAssetMetadata: ImageAssetMetadata[] = [
  ...images(demoConfigurations[2].id, creamImages, creamFinishes), // 24" / Dial / Bar
  ...images(demoConfigurations[4].id, greenImages, greenFinishes), // 30" / Keypad / Bar
  ...images(demoConfigurations[7].id, orangeImages, orangeFinishes), // 30" / Dial / Knob
]
