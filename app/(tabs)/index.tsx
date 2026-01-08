import { Canvas } from "@react-three/fiber/native";
import React, { useRef } from "react";
import { StyleSheet, Text, View } from "react-native";
import * as THREE from "three";

const RotatingBox: React.FC<any> = ({position, color}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  // useFrame((state) => {
  //   if (!meshRef.current) return;
  //   const t = state.clock.getElapsedTime();
  //   meshRef.current.rotation.x = t * 0.6;
  //   meshRef.current.rotation.y = t * 0.9;
  // });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

export default function TabHomeScreen() {
  const CAM_Z = 1; // try 1, 3, 10, 300
  const fov = 50

  return (
    <View style={styles.container}>
      <Canvas
        key={CAM_Z + fov}
        style={styles.canvas}
        frameloop="always"
        camera={{ position: [1.5, CAM_Z, 3], fov: fov }}
        onCreated={({ gl }) => {
          // Force a known-good clear color so we can visually confirm GL is drawing
          gl.setClearColor("#ffffff", 1);
        }}
      >
        {/* Helpers for debugging visibility */}
        <axesHelper args={[2]} />
        <gridHelper args={[3, 10]} />

        <ambientLight intensity={0.3} />
        <directionalLight position={[1, 1.2, 2]} intensity={1} />

        <RotatingBox position={[0, 0.25, 0]} color={"rgba(219, 67, 67, 1)"}/>
        <RotatingBox position={[0.6, 0, 0]} color={"rgba(141, 219, 68, 1)"}/>
      </Canvas>

      {/* Debug overlay to confirm the screen is rendering */}
      <Text style={styles.debug}>R3F Canvas mounted</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  canvas: { flex: 1 },
  debug: {
    position: "absolute",
    top: 12,
    left: 12,
    color: "white",
    fontSize: 14,
  },
});
