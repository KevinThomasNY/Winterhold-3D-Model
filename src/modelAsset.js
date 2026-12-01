import { GLTFAnimationPointerExtension } from "@needle-tools/three-animation-pointer";

export const modelUrl = "./Winterhold3DModel.glb";

export const animationClips = {
  "Fan 1": "BAC_M_Fan_Final_0Action.001",
  "Fan 2": "BAC_M_Fan_Final_0Action.003",
  "Data Flow": "Data Flow | looping currents",
  "Ambient Activity": "Ambient Activity | subtle light signals",
};

const animationPointer = (parser) => new GLTFAnimationPointerExtension(parser);
const databaseRingTrack =
  /^\.materials\.Database 0[12] - Cylinder and light rings \| breathing material\.emissive$/;

const databaseRingPulses = () => ({
  name: "WinterholdDatabaseRingPulses",
  afterRoot({ animations }) {
    const ambient = animations.find((clip) => clip.name === animationClips["Ambient Activity"]);
    for (const track of ambient?.tracks ?? []) {
      if (!databaseRingTrack.test(track.name)) continue;

      const { values } = track;
      const channels = track.getValueSize();
      for (let index = channels; index < values.length; index++) {
        const resting = values[index % channels];
        // Turn the export's subtle dips into brighter pulses while keeping their timing.
        if (values[index] < resting) {
          values[index] = resting + (resting - values[index]) * 18;
        }
      }
    }
  },
});

export function extendModelLoader(loader) {
  loader.register(animationPointer);
  loader.register(databaseRingPulses);
}
