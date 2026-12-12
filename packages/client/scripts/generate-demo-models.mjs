// Generates the placeholder safe/parts models used by demo mode.
//
// Replace the generated .glb files in ../src/demo/assets with real CAD exports
// whenever they are available. The node names below must be preserved:
//   Body_Hinge_Pivot-1
//   Large_Door_w_Mount
//   Keypad_Mount_Door-1
//   Drop_Handle_Mount-1
//
// Run with: pnpm --filter client exec node scripts/generate-demo-models.mjs

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as THREE from 'three'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'

// GLTFExporter reads Blobs through FileReader, which is not available in Node.
if (typeof globalThis.FileReader === 'undefined') {
  globalThis.FileReader = class FileReader {
    result = null
    onloadend = null

    readAsArrayBuffer(blob) {
      blob.arrayBuffer().then((buffer) => {
        this.result = buffer
        this.onloadend?.()
      })
    }

    readAsDataURL(blob) {
      blob.arrayBuffer().then((buffer) => {
        const base64 = Buffer.from(buffer).toString('base64')
        this.result = `data:${blob.type || 'application/octet-stream'};base64,${base64}`
        this.onloadend?.()
      })
    }
  }
}

const outputDir = resolve(dirname(fileURLToPath(import.meta.url)), '../src/demo/assets')

// The production viewer camera/orbit constraints are tuned to the size of the
// real safe models. Keep the placeholder safes inside that same viewing window
// at the viewer's maximum orbit distance so the whole safe (including the
// opened door) stays visible without changing the shared camera constraints.
const SAFE_SCALE = 0.42

const material = (color, options = {}) =>
  new THREE.MeshStandardMaterial({
    color,
    roughness: 0.55,
    metalness: 0.15,
    ...options,
  })

const box = (name, size, position, color, options) => {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material(color, options))
  mesh.name = name
  mesh.position.set(...position)
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}

const cylinder = (name, radiusTop, radiusBottom, height, position, color, options = {}) => {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusTop, radiusBottom, height, 32),
    material(color, options),
  )
  mesh.name = name
  mesh.position.set(...position)
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}

const sphere = (name, radius, position, color, options) => {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 20), material(color, options))
  mesh.name = name
  mesh.position.set(...position)
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}

function createSafe({ name, width, height, depth, doorWidth, doorHeight }) {
  const root = new THREE.Group()
  root.name = 'Body'
  root.scale.setScalar(SAFE_SCALE)

  root.add(box('Body_Carcass', [width, height, depth], [0, 0, 0], '#a3b18a'))

  const plinthHeight = 0.14
  root.add(
    box(
      'Body_Plinth',
      [width + 0.08, plinthHeight, depth + 0.08],
      [0, -height / 2 - plinthHeight / 2 + 0.02, 0],
      '#6b7280',
      { roughness: 0.8, metalness: 0.05 },
    ),
  )
  root.add(
    box(
      'Body_Top',
      [width + 0.05, 0.06, depth + 0.05],
      [0, height / 2 + 0.03, 0],
      '#4b5563',
      { roughness: 0.45, metalness: 0.35 },
    ),
  )

  const hinge = new THREE.Group()
  hinge.name = 'Body_Hinge_Pivot-1'
  hinge.position.set(doorWidth / 2 - 0.01, 0, depth / 2 + 0.01)
  root.add(hinge)

  const door = box(
    'Large_Door_w_Mount',
    [doorWidth, doorHeight, 0.1],
    [-doorWidth / 2 + 0.01, 0, 0.03],
    '#9ca3af',
    { roughness: 0.35, metalness: 0.65 },
  )
  hinge.add(door)

  door.add(
    box(
      'Door_Panel',
      [doorWidth - 0.34, doorHeight - 0.34, 0.025],
      [0, 0, 0.06],
      '#d1d5db',
      { roughness: 0.4, metalness: 0.55 },
    ),
  )

  const keypadMount = new THREE.Object3D()
  keypadMount.name = 'Keypad_Mount_Door-1'
  keypadMount.position.set(-(doorWidth / 2 - 0.36), doorHeight / 2 - 0.48, 0.075)
  door.add(keypadMount)

  const handleMount = new THREE.Object3D()
  handleMount.name = 'Drop_Handle_Mount-1'
  handleMount.position.set(-(doorWidth / 2 - 0.36), -0.12, 0.075)
  door.add(handleMount)

  return root
}

function createKeypad() {
  const root = new THREE.Group()
  root.name = 'Keypad'

  root.add(box('Keypad_Base', [0.38, 0.5, 0.05], [0, 0, 0.025], '#111827'))
  root.add(box('Keypad_Screen', [0.26, 0.12, 0.015], [0, 0.14, 0.06], '#1f2937'))
  root.add(box('Keypad_Brand', [0.16, 0.03, 0.015], [0, 0.23, 0.06], '#374151'))

  for (let row = 0; row < 4; row += 1) {
    for (let column = 0; column < 3; column += 1) {
      root.add(
        box(
          `Keypad_Button_${row}_${column}`,
          [0.07, 0.055, 0.02],
          [-0.09 + column * 0.09, 0.04 - row * 0.075, 0.062],
          '#e5e7eb',
          { roughness: 0.7 },
        ),
      )
    }
  }

  return root
}

function createDialLock() {
  const root = new THREE.Group()
  root.name = 'Dial_Lock'

  const base = cylinder('Dial_Base', 0.17, 0.17, 0.05, [0, 0, 0.025], '#111827')
  base.rotation.x = Math.PI / 2
  root.add(base)

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.13, 0.018, 16, 40),
    material('#6b7280', { roughness: 0.35, metalness: 0.7 }),
  )
  ring.name = 'Dial_Ring'
  ring.position.set(0, 0, 0.055)
  root.add(ring)

  const dial = cylinder('Dial_Knob', 0.1, 0.1, 0.06, [0, 0, 0.07], '#d1d5db', {
    roughness: 0.3,
    metalness: 0.8,
  })
  dial.rotation.x = Math.PI / 2
  root.add(dial)

  root.add(box('Dial_Marker', [0.012, 0.05, 0.012], [0, 0.08, 0.105], '#111827'))

  return root
}

function createBarHandle() {
  const root = new THREE.Group()
  root.name = 'Bar_Handle'

  root.add(box('Handle_Plate', [0.13, 0.34, 0.04], [0, 0, 0.02], '#111827'))
  root.add(cylinder('Handle_Post_Top', 0.04, 0.04, 0.12, [0, 0.13, 0.09], '#9ca3af'))

  const topPost = root.children.at(-1)
  topPost.rotation.x = Math.PI / 2

  root.add(cylinder('Handle_Post_Bottom', 0.04, 0.04, 0.12, [0, -0.13, 0.09], '#9ca3af'))
  const bottomPost = root.children.at(-1)
  bottomPost.rotation.x = Math.PI / 2

  root.add(cylinder('Handle_Bar', 0.045, 0.045, 0.86, [0, 0, 0.15], '#d1d5db', {
    roughness: 0.25,
    metalness: 0.85,
  }))

  return root
}

function createKnobHandle() {
  const root = new THREE.Group()
  root.name = 'Knob_Handle'

  const plate = cylinder('Knob_Plate', 0.13, 0.13, 0.04, [0, 0, 0.02], '#111827')
  plate.rotation.x = Math.PI / 2
  root.add(plate)

  const stem = cylinder('Knob_Stem', 0.045, 0.045, 0.13, [0, 0, 0.1], '#9ca3af')
  stem.rotation.x = Math.PI / 2
  root.add(stem)

  root.add(sphere('Knob_Grip', 0.11, [0, 0, 0.19], '#d1d5db', {
    roughness: 0.3,
    metalness: 0.8,
  }))

  return root
}

async function exportGlb(object, filename) {
  const exporter = new GLTFExporter()
  const result = await new Promise((resolvePromise, reject) => {
    exporter.parse(object, resolvePromise, reject, { binary: true, onlyVisible: true })
  })
  await writeFile(resolve(outputDir, filename), Buffer.from(result))
  console.log(`wrote ${filename}`)
}

await mkdir(outputDir, { recursive: true })

await exportGlb(
  createSafe({ name: 'Safe 24', width: 1.7, height: 2, depth: 1.4, doorWidth: 1.62, doorHeight: 1.92 }),
  'safe-24.glb',
)
await exportGlb(
  createSafe({ name: 'Safe 30', width: 1.95, height: 2.3, depth: 1.6, doorWidth: 1.86, doorHeight: 2.2 }),
  'safe-30.glb',
)
await exportGlb(createKeypad(), 'keypad.glb')
await exportGlb(createDialLock(), 'dial-lock.glb')
await exportGlb(createBarHandle(), 'bar-handle.glb')
await exportGlb(createKnobHandle(), 'knob-handle.glb')
