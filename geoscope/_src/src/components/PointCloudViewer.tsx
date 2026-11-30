import { Suspense, useRef } from "react";
import { motion } from "framer-motion";
import { Canvas, useLoader, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { PLYLoader } from "three/examples/jsm/loaders/PLYLoader.js";
import type { Points as ThreePoints } from "three";

function SlamPointCloud({ plyPath }: { plyPath: string }) {
  const geometry = useLoader(PLYLoader, plyPath);
  const pointsRef = useRef<ThreePoints>(null);

  // Gentle idle spin so the cloud reads as 3D before the user touches it.
  useFrame((_, delta) => {
    if (pointsRef.current) pointsRef.current.rotation.y += delta * 0.05;
  });

  return (
    <points ref={pointsRef} geometry={geometry} rotation={[Math.PI, 0, 0]}>
      <pointsMaterial size={0.012} vertexColors sizeAttenuation depthWrite={false} />
    </points>
  );
}

export function PointCloudViewer({ plyPath }: { plyPath: string }) {
  const base = import.meta.env.BASE_URL;
  return (
    <section className="relative w-full overflow-hidden bg-[#1b1b1b] px-5 pt-2 pb-20 font-['Inter_Tight',_sans-serif] font-light text-white lg:px-10 lg:pt-3 lg:pb-32">
      <motion.div
        className="relative h-[420px] w-full overflow-hidden rounded-sm border border-white/10 bg-[#111111] lg:h-[600px]"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Canvas camera={{ position: [0, 0.4, 1.6], fov: 50 }} dpr={[1, 2]}>
          <Suspense fallback={null}>
            <SlamPointCloud plyPath={`${base}${plyPath}`} />
          </Suspense>
          <OrbitControls
            enableDamping
            dampingFactor={0.08}
            minDistance={0.3}
            maxDistance={4}
            autoRotate={false}
          />
        </Canvas>
      </motion.div>


      <motion.p
        className="mt-4 text-sm text-white/50 lg:text-base"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
      >
        Drag to orbit, scroll to zoom.
      </motion.p>

      <p className="mt-2 text-xs text-white/30 lg:text-sm">
        Live SLAM point cloud from a single monocular pass — the same reconstruction that
        anchors the prospective render.
      </p>
    </section>
  );
}
