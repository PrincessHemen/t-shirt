'use client'; 

import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import useCustomizerStore from '@/store/useCustomizerStore';
import { TextureLoader, CanvasTexture } from 'three';
import { useEffect } from 'react';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

// Define dracoLoader outside the component to prevent re-instantiation on every render.
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('https://www.gstatic.com/draco/v1/decoders/');

function generateCanvasTexture({ logo, name, number }) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Draw background (white or light grey as base texture)
  ctx.fillStyle = '#f0f0f0';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Load and draw logo (if available)
  if (logo) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = logo;
    img.onload = () => {
      ctx.drawImage(img, 400, 100, 224, 224); // logo centered upper chest
    };
  }

  // Draw name
  ctx.fillStyle = 'black';
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(name?.toUpperCase() || '', canvas.width / 2, 800); // back of shirt

  // Draw number
  ctx.font = 'bold 140px Arial';
  ctx.fillText(number || '', canvas.width / 2, 950);

  // Convert to texture
  const texture = new CanvasTexture(canvas);
  texture.flipY = false; // Important: Three.js loads Y-inverted
  texture.needsUpdate = true;

  return texture;
}


const ShirtModel = () => {
  const { scene } = useGLTF(
    '../assets/oversized_t-shirt-final.glb',
    (loader) => {
      loader.setDRACOLoader(dracoLoader);
    }
  );

  const { logo, name, number } = useCustomizerStore();

  // Log scene and meshes once after load
  useEffect(() => {
    console.log('Scene graph (children of root):', scene);
    scene.traverse((child) => {
      if (child.isMesh) {
        console.log('Mesh found:', child.name, child);
      }
    });
  }, [scene]);

  // Log new props
  useEffect(() => {
    console.log('New props applied:', { logo, name, number });
  }, [logo, name, number]);

  // Apply updated texture to the shirt mesh
  useEffect(() => {
    if (!scene) return;

    scene.traverse((child) => {
      if (child.isMesh && child.name === 'Object_2') {
        const texture = generateCanvasTexture({ logo, name, number });
        child.material.map = texture;
        child.material.needsUpdate = true;
      }
    });
  }, [scene, logo, name, number]);

  return <primitive object={scene} scale={2} position={[0, -2.5, 0]} />;
};


export default function TShirtViewer({ logo, name, number }) {
  return (
    // The Canvas component sets up the 3D scene and camera
    // `camera.position`: [x, y, z] determines where the camera is placed in the 3D space
    // - x = 0: centered horizontally
    // - y = 1.5: 1.5 units above the ground (height)
    // - z = 3: 3 units in front of the model (depth), pulling the camera backward so the whole shirt is in view
    // `fov` = 50: Field of view in degrees — affects how zoomed in or wide the scene looks. Lower is more zoomed in.
    <Canvas camera={{ position: [0, 1.5, 3], fov: 50 }}>

      {/* Ambient light softly lights the whole scene evenly */}
      {/* `intensity = 0.5`: fairly dim — 1 is standard brightness. Less means a softer, moodier look */}
      <ambientLight intensity={0.5} />

      {/* Directional light simulates sunlight, shining from a specific direction */}
      {/* Directional light shining from the front-right-top */}
      <directionalLight position={[2, 2, 2]} intensity={1.2} />
      {/* Directional light shining from the back-left-top */}
      <directionalLight position={[-2, 2, -2]} intensity={0.8} />
      
      {/* The ShirtModel component renders the 3D shirt model */}
      <ShirtModel />

      {/* OrbitControls allows the user to rotate the view around the shirt */}
      <OrbitControls 
        enableZoom={false} // Prevent scroll zoom
        enablePan={false} // Prevent panning
        autoRotate={false} // No auto-movement
        rotateSpeed={0.75} // Slower, more controlled rotation
        enableDamping={true} // Smooth drag rotation
        dampingFactor={0.1} // Controls "momentum" feel
        minPolarAngle={Math.PI / 2} // Lock vertical rotation
        maxPolarAngle={Math.PI / 2} 
      />
    </Canvas>
  );
}
