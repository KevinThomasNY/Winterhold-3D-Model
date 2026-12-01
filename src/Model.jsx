import { useAnimations, useGLTF } from "@react-three/drei";
import { useEffect } from "react";
import { useControls } from "leva";
import { animationClips, extendModelLoader, modelUrl } from "./modelAsset.js";

const allClips = Object.values(animationClips);
const playbackOptions = {
  "Play All": "all",
  ...animationClips,
  "Stop All": "stop",
};

export default function Model() {
  const model = useGLTF(modelUrl, true, true, extendModelLoader);
  const { actions, mixer } = useAnimations(model.animations, model.scene);

  const { animation } = useControls({
    animation: {
      label: "Animation",
      value: "all",
      options: playbackOptions,
    },
  });

  useEffect(() => {
    if (animation === "stop") return;

    const clips = animation === "all" ? allClips : [animation];
    for (const name of clips) {
      actions[name]?.reset().play();
    }

    return () => mixer.stopAllAction();
  }, [actions, animation, mixer]);

  return (
    <primitive
      object={model.scene}
      scale={3.7}
      position={[-1, -0.2, 0.7]}
      rotation={[0, 0.45, 0]}
    />
  );
}
useGLTF.preload(modelUrl, true, true, extendModelLoader);
