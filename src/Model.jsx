import { useAnimations } from "@react-three/drei";
import { useLoader } from "@react-three/fiber";
import { GLTFLoader } from "three-stdlib";
import { preload } from "react-dom";
import { useEffect } from "react";
import { useControls } from "leva";
import { animationClips, extendModelLoader, modelUrl } from "./modelAsset.js";

const allClips = Object.values(animationClips);
const playbackOptions = {
  "Play All": "all",
  ...animationClips,
  "Stop All": "stop",
};

function updateProgress(fraction) {
  const percent = Math.floor(fraction * 100) + "%";
  document.getElementById("loading-bar").style.width = percent;
  document.getElementById("loading-percent").textContent = percent;
}

export default function Model() {
  const model = useLoader(GLTFLoader, modelUrl, extendModelLoader, ({ loaded, total }) => {
    if (total) updateProgress(loaded / total);
  });

  useEffect(() => {
    const overlay = document.getElementById("loading");
    if (!overlay) return;
    updateProgress(1);
    const fade = overlay.animate({ opacity: [1, 0] }, 300);
    fade.onfinish = () => overlay.remove();
  }, []);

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
preload(modelUrl, { as: "fetch", crossOrigin: "anonymous" });
