import * as THREE from "three";

export interface BrushedMetalMaps {
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates lightweight procedural brushed-titanium bump and roughness maps
 * on offscreen canvases (zero network requests, instant initialization).
 */
export function createBrushedMetalMaps(): BrushedMetalMaps {
  const width = 512;
  const height = 256;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext("2d");

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rCtx = roughCanvas.getContext("2d");

  if (bCtx && rCtx) {
    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, width, height);

    rCtx.fillStyle = "#525252";
    rCtx.fillRect(0, 0, width, height);

    // Deterministic pseudo-random streaks for directional brushing
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < 1600; i++) {
      const y = rand() * height;
      const x = rand() * width;
      const len = 40 + rand() * 190;
      const alpha = 0.04 + rand() * 0.14;
      const bright = rand() > 0.5 ? 235 : 30;
      bCtx.fillStyle = `rgba(${bright},${bright},${bright},${alpha})`;
      bCtx.fillRect(x, y, len, 1);

      const rVal = Math.floor(65 + rand() * 75);
      rCtx.fillStyle = `rgba(${rVal},${rVal},${rVal},${alpha * 0.9})`;
      rCtx.fillRect(x, y, len, 1.2);
    }

    // Subtle machined seam lines along the band circumference
    bCtx.fillStyle = "rgba(10,10,10,0.85)";
    bCtx.fillRect(0, Math.floor(height * 0.18), width, 2);
    bCtx.fillRect(0, Math.floor(height * 0.82), width, 2);

    bCtx.fillStyle = "rgba(220,220,220,0.45)";
    bCtx.fillRect(0, Math.floor(height * 0.19), width, 1);
    bCtx.fillRect(0, Math.floor(height * 0.81), width, 1);

    // Precision tick marks along the band center
    for (let x = 0; x < width; x += 32) {
      const isMajor = x % 128 === 0;
      bCtx.fillStyle = isMajor ? "rgba(0,0,0,0.8)" : "rgba(0,0,0,0.45)";
      bCtx.fillRect(x, Math.floor(height * 0.44), isMajor ? 2 : 1, isMajor ? 28 : 14);
    }
  }

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(4, 1);
  bumpMap.anisotropy = 4;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(4, 1);
  roughnessMap.anisotropy = 4;

  return {
    bumpMap,
    roughnessMap,
    dispose: () => {
      bumpMap.dispose();
      roughnessMap.dispose();
    },
  };
}
