import * as THREE from "three";

export interface BrushedMetalMaps {
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates ultra-smooth, satin-machined brushed titanium bump and roughness
 * maps on high-resolution offscreen canvases.
 * Designed specifically to eliminate irregular blotchy specular artifacts under
 * intense grazing studio lighting while keeping authentic fine CNC grain.
 */
export function createBrushedMetalMaps(): BrushedMetalMaps {
  const width = 1024;
  const height = 512;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext("2d");

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rCtx = roughCanvas.getContext("2d");

  if (bCtx && rCtx) {
    // Perfectly even satin mid-tone baseline
    bCtx.fillStyle = "rgb(128,128,128)";
    bCtx.fillRect(0, 0, width, height);

    // Uniform silky satin roughness baseline (~0.27)
    rCtx.fillStyle = "rgb(68,68,68)";
    rCtx.fillRect(0, 0, width, height);

    // Ultra-fine full-width anisotropic lathe brushing (zero blocky short patches)
    let seed = 202617;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let y = 0; y < height; y++) {
      const wave = Math.sin(y * 0.09) * 3.5;
      const bVal = Math.round(128 + wave + (rand() - 0.5) * 9);
      bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bCtx.fillRect(0, y, width, 1);

      const rVal = Math.round(68 + wave * 0.7 + (rand() - 0.5) * 7);
      rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      rCtx.fillRect(0, y, width, 1);
    }

    // Subtle soft horizontal sheen ribbons for uniform circular flow
    const sheen = bCtx.createLinearGradient(0, 0, 0, height);
    sheen.addColorStop(0, "rgba(255,255,255,0.03)");
    sheen.addColorStop(0.5, "rgba(0,0,0,0.0)");
    sheen.addColorStop(1, "rgba(255,255,255,0.03)");
    bCtx.fillStyle = sheen;
    bCtx.fillRect(0, 0, width, height);
  }

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 1);
  bumpMap.generateMipmaps = true;
  bumpMap.minFilter = THREE.LinearMipmapLinearFilter;
  bumpMap.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 1);
  roughnessMap.generateMipmaps = true;
  roughnessMap.minFilter = THREE.LinearMipmapLinearFilter;
  roughnessMap.anisotropy = 8;

  return {
    bumpMap,
    roughnessMap,
    dispose: () => {
      bumpMap.dispose();
      roughnessMap.dispose();
    },
  };
}
