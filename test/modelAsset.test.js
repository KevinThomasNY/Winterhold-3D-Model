import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { AnimationMixer } from "three";
import { GLTFLoader } from "three-stdlib";
import { animationClips, extendModelLoader, modelUrl } from "../src/modelAsset.js";

test("the public model has playable clips for each animation option", async () => {
  const file = await readFile(new URL(`../public/${modelUrl}`, import.meta.url));
  const loader = new GLTFLoader();
  extendModelLoader(loader);
  const data = file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength);
  const { animations, scene } = await loader.parseAsync(data, "");

  for (const [label, name] of Object.entries(animationClips)) {
    const clip = animations.find((animation) => animation.name === name);
    assert.ok(clip?.tracks.length && clip.duration > 0, `${label} must have a playable clip`);
  }

  const materials = new Set();
  scene.traverse((object) => {
    for (const material of [].concat(object.material ?? [])) {
      if (material.emissive) materials.add(material);
    }
  });
  const sampleColors = () =>
    Array.from(materials, (material) => [material.color.getHex(), material.emissive.getHex()]);

  const restingColors = sampleColors();
  const rings = [...materials].filter((material) =>
    material.name.includes("Cylinder and light rings"),
  );
  assert.equal(rings.length, 2);
  const restingRingLevels = rings.map((material) => material.emissive.b);
  const peakRingLevels = [...restingRingLevels];

  const mixer = new AnimationMixer(scene);
  const ambientClip = animations.find((clip) => clip.name === animationClips["Ambient Activity"]);
  mixer.clipAction(ambientClip).play();
  mixer.update(7);
  assert.notDeepEqual(sampleColors(), restingColors);
  mixer.setTime(0);
  for (let elapsed = 0; elapsed < ambientClip.duration; elapsed += 0.25) {
    mixer.update(0.25);
    rings.forEach((material, index) => {
      peakRingLevels[index] = Math.max(peakRingLevels[index], material.emissive.b);
    });
  }
  rings.forEach((material, index) => {
    assert.ok(
      peakRingLevels[index] - restingRingLevels[index] >= 0.5,
      `${material.name} must brighten visibly above its resting level`,
    );
  });
  mixer.stopAllAction();
  assert.deepEqual(sampleColors(), restingColors);
});
