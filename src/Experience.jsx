import { PresentationControls } from "@react-three/drei";
import { Perf } from "r3f-perf";
import Model from "./Model";
import { Suspense } from "react";

export default function Experience() {
  return (
    <>
      <Perf position="bottom-left" />
      <directionalLight castShadow position={[1, 4, 2]} intensity={2.2} />
      <ambientLight intensity={0.3} />
      <Suspense fallback={null}>
        <PresentationControls
          snap
          global={true}
          zoom={1}
          rotation={[0, 0, 0]}
          polar={[0, Math.PI / 50]}
          azimuth={[-Math.PI / 8, Math.PI / 12]}
        >
          <Model />
        </PresentationControls>
      </Suspense>
    </>
  );
}
