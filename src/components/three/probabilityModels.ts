import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

function createCanvas(size = 256): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

export function createDieFaceTexture(
  value: number,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(256);

  // Warm ivory acrylic face
  ctx.fillStyle = '#FFFDF7';
  ctx.fillRect(0, 0, 256, 256);

  const pipPositions: Record<number, [number, number][]> = {
    1: [[128, 128]],
    2: [
      [70, 70],
      [186, 186],
    ],
    3: [
      [70, 70],
      [128, 128],
      [186, 186],
    ],
    4: [
      [70, 70],
      [186, 70],
      [70, 186],
      [186, 186],
    ],
    5: [
      [70, 70],
      [186, 70],
      [128, 128],
      [70, 186],
      [186, 186],
    ],
    6: [
      [70, 64],
      [186, 64],
      [70, 128],
      [186, 128],
      [70, 192],
      [186, 192],
    ],
  };

  const radius = value === 1 ? 28 : 20;
  ctx.fillStyle = value === 1 ? '#DC2626' : '#0F172A';

  for (const [px, py] of pipPositions[value] || []) {
    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/**
 * Target Euler rotations [rx, ry, rz] to place the chosen die number facing +Y (top):
 * Face layout on die:
 * +Y -> 1, -Y -> 6
 * +Z -> 2, -Z -> 5
 * +X -> 3, -X -> 4
 */
export const DIE_TOP_ROTATIONS: Record<number, [number, number, number]> = {
  1: [0, 0, 0],
  6: [Math.PI, 0, 0],
  2: [-Math.PI / 2, 0, 0],
  5: [Math.PI / 2, 0, 0],
  3: [0, 0, Math.PI / 2],
  4: [0, 0, -Math.PI / 2],
};

export function createDie3D(
  _faceTextures?: THREE.CanvasTexture[]
): THREE.Group {
  const group = new THREE.Group();
  // Inner pivot centered at (0, 0.48, 0) so rotating any face up keeps cube grounded at y=0
  const pivot = new THREE.Group();
  pivot.position.y = 0.48;
  group.add(pivot);
  group.userData.pivot = pivot;

  // Primary silhouette: true equilateral 1:1:1 rounded ivory resin cube (0.96 x 0.96 x 0.96)
  const bodyGeo = new RoundedBoxGeometry(0.96, 0.96, 0.96, 4, 0.13);
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xfdfaf0,
    roughness: 0.16,
    metalness: 0.02,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  pivot.add(bodyMesh);

  // 3D inlaid pip discs flush on all 6 faces (opposite faces sum to 7)
  const darkPipMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.35,
    metalness: 0.1,
  });
  const redPipMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    roughness: 0.25,
    metalness: 0.08,
  });

  const stdPipGeo = new THREE.CylinderGeometry(0.088, 0.088, 0.022, 24);
  const bigPipGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.022, 24);

  const pipLayout2D: Record<number, [number, number][]> = {
    1: [[0, 0]],
    2: [
      [-0.2, -0.2],
      [0.2, 0.2],
    ],
    3: [
      [-0.21, -0.21],
      [0, 0],
      [0.21, 0.21],
    ],
    4: [
      [-0.2, -0.2],
      [0.2, -0.2],
      [-0.2, 0.2],
      [0.2, 0.2],
    ],
    5: [
      [-0.21, -0.21],
      [0.21, -0.21],
      [0, 0],
      [-0.21, 0.21],
      [0.21, 0.21],
    ],
    6: [
      [-0.19, -0.22],
      [0.19, -0.22],
      [-0.19, 0],
      [0.19, 0],
      [-0.19, 0.22],
      [0.19, 0.22],
    ],
  };

  interface FaceSpec {
    val: number;
    normal: [number, number, number];
    uAxis: [number, number, number];
    vAxis: [number, number, number];
    rot: [number, number, number];
  }

  const faces: FaceSpec[] = [
    { val: 1, normal: [0, 1, 0], uAxis: [1, 0, 0], vAxis: [0, 0, 1], rot: [0, 0, 0] },
    { val: 6, normal: [0, -1, 0], uAxis: [1, 0, 0], vAxis: [0, 0, -1], rot: [Math.PI, 0, 0] },
    { val: 2, normal: [0, 0, 1], uAxis: [1, 0, 0], vAxis: [0, 1, 0], rot: [Math.PI / 2, 0, 0] },
    { val: 5, normal: [0, 0, -1], uAxis: [-1, 0, 0], vAxis: [0, 1, 0], rot: [-Math.PI / 2, 0, 0] },
    { val: 3, normal: [1, 0, 0], uAxis: [0, 0, -1], vAxis: [0, 1, 0], rot: [0, 0, -Math.PI / 2] },
    { val: 4, normal: [-1, 0, 0], uAxis: [0, 0, 1], vAxis: [0, 1, 0], rot: [0, 0, Math.PI / 2] },
  ];

  const faceDist = 0.474;
  for (const f of faces) {
    const coords = pipLayout2D[f.val];
    const geo = f.val === 1 ? bigPipGeo : stdPipGeo;
    const mat = f.val === 1 ? redPipMat : darkPipMat;

    for (const [u, v] of coords) {
      const pip = new THREE.Mesh(geo, mat);
      pip.position.set(
        f.normal[0] * faceDist + f.uAxis[0] * u + f.vAxis[0] * v,
        f.normal[1] * faceDist + f.uAxis[1] * u + f.vAxis[1] * v,
        f.normal[2] * faceDist + f.uAxis[2] * u + f.vAxis[2] * v
      );
      pip.rotation.set(f.rot[0], f.rot[1], f.rot[2]);
      pivot.add(pip);
    }
  }

  return group;
}

export function createCoinFaceTexture(
  letter: 'A' | 'G',
  maxAnisotropy: number
): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512);
  const cx = 256;
  const cy = 256;

  // Bimetallic outer ring (brushed silver-steel on A, warm antique gold on G)
  const outerGrad = ctx.createRadialGradient(cx, cy, 130, cx, cy, 256);
  if (letter === 'A') {
    outerGrad.addColorStop(0, '#F1F5F9');
    outerGrad.addColorStop(0.7, '#CBD5E1');
    outerGrad.addColorStop(1, '#64748B');
  } else {
    outerGrad.addColorStop(0, '#FEF08A');
    outerGrad.addColorStop(0.7, '#EAB308');
    outerGrad.addColorStop(1, '#92400E');
  }
  ctx.fillStyle = outerGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Reeded / beaded inner rim dots around perimeter
  ctx.fillStyle = letter === 'A' ? '#475569' : '#78350F';
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const bx = cx + Math.cos(a) * 232;
    const by = cy + Math.sin(a) * 232;
    ctx.beginPath();
    ctx.arc(bx, by, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Inner metallic core disc (gold brass for Angka, cool platinum-sky for Gambar)
  const coreGrad = ctx.createRadialGradient(cx - 24, cy - 24, 18, cx, cy, 174);
  if (letter === 'A') {
    coreGrad.addColorStop(0, '#FEF9C3');
    coreGrad.addColorStop(0.55, '#FACC15');
    coreGrad.addColorStop(1, '#CA8A04');
  } else {
    coreGrad.addColorStop(0, '#F8FAFC');
    coreGrad.addColorStop(0.6, '#BAE6FD');
    coreGrad.addColorStop(1, '#0284C7');
  }
  ctx.beginPath();
  ctx.arc(cx, cy, 174, 0, Math.PI * 2);
  ctx.fillStyle = coreGrad;
  ctx.fill();

  ctx.lineWidth = 8;
  ctx.strokeStyle = letter === 'A' ? '#854D0E' : '#075985';
  ctx.stroke();

  // Inner engraved dashed ring
  ctx.setLineDash([12, 8]);
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 152, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Center emblem: Numeric coin feel for A (ANGKA), Crest star badge for G (GAMBAR)
  ctx.fillStyle = letter === 'A' ? '#422006' : '#082F49';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (letter === 'A') {
    ctx.font = 'bold 170px Outfit, sans-serif';
    ctx.fillText('A', cx, 232);
    ctx.font = 'bold 34px Outfit, sans-serif';
    ctx.fillText('ANGKA · SISI A', cx, 350);
  } else {
    // Draw a crisp geometric star crest above "G"
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 52 : 22;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const sx = cx + Math.cos(a) * r;
      const sy = 165 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.fill();

    ctx.font = 'bold 96px Outfit, sans-serif';
    ctx.fillText('G', cx, 278);
    ctx.font = 'bold 34px Outfit, sans-serif';
    ctx.fillText('GAMBAR · SISI G', cx, 355);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createCoin3D(
  texA: THREE.CanvasTexture,
  texG: THREE.CanvasTexture
): THREE.Group {
  const group = new THREE.Group();
  // Centered inner pivot at y=0.065 so flipping x=Math.PI keeps coin resting cleanly on pedestal
  const pivot = new THREE.Group();
  pivot.position.y = 0.065;
  group.add(pivot);
  group.userData.pivot = pivot;

  // Primary silhouette: bimetallic round coin disc (side, top +Y = A, bottom -Y = G)
  const coinGeo = new THREE.CylinderGeometry(0.6, 0.6, 0.09, 64);
  const edgeMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    metalness: 0.88,
    roughness: 0.24,
  });
  const topMat = new THREE.MeshStandardMaterial({
    map: texA,
    metalness: 0.62,
    roughness: 0.28,
  });
  const botMat = new THREE.MeshStandardMaterial({
    map: texG,
    metalness: 0.62,
    roughness: 0.28,
  });
  const coinMesh = new THREE.Mesh(coinGeo, [edgeMat, topMat, botMat]);
  coinMesh.castShadow = true;
  coinMesh.receiveShadow = true;
  pivot.add(coinMesh);

  // Raised milled rim collars around both faces centered symmetrically around y=0 in pivot
  const collarGeo = new THREE.TorusGeometry(0.585, 0.022, 12, 64);
  const collarMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    metalness: 0.9,
    roughness: 0.18,
  });
  const topCollar = new THREE.Mesh(collarGeo, collarMat);
  topCollar.rotation.x = Math.PI / 2;
  topCollar.position.y = 0.045;
  pivot.add(topCollar);

  const botCollar = new THREE.Mesh(collarGeo.clone(), collarMat);
  botCollar.rotation.x = Math.PI / 2;
  botCollar.position.y = -0.045;
  pivot.add(botCollar);

  return group;
}

export function createBallTexture(
  letter: string,
  baseHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(256);

  // Bright full-color gradient across the entire sphere surface (no white stripe)
  const grad = ctx.createRadialGradient(128, 112, 24, 128, 128, 160);
  grad.addColorStop(0, baseHex);
  grad.addColorStop(1, baseHex);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle glossy highlight accent + clean crisp letter only (keeps ball full-color)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.font = 'bold 54px Outfit, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter, 128, 130);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createBall3D(
  _letter: string,
  colorHex: number,
  texture: THREE.CanvasTexture
): THREE.Group {
  const group = new THREE.Group();

  const sphereGeo = new THREE.SphereGeometry(0.245, 28, 28);
  const sphereMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    map: texture,
    emissive: colorHex,
    emissiveIntensity: 0.24,
    roughness: 0.14,
    metalness: 0.04,
    clearcoat: 0.95,
    clearcoatRoughness: 0.08,
  });
  const sphere = new THREE.Mesh(sphereGeo, sphereMat);
  sphere.position.y = 0.245;
  // Orient canvas UV seam center (+X) cleanly toward front camera (+Z)
  sphere.rotation.y = -Math.PI / 2;
  sphere.castShadow = true;
  sphere.receiveShadow = true;
  group.add(sphere);

  return group;
}

export function createGlassBox3D(isSoftwareGl: boolean): THREE.Group {
  const group = new THREE.Group();

  // Base slate tray (grounded at y=0)
  const baseGeo = new THREE.BoxGeometry(2.6, 0.14, 2.0);
  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.55,
    metalness: 0.18,
  });
  const base = new THREE.Mesh(baseGeo, baseMat);
  base.position.y = 0.07;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // Brass corner pillars
  const pillarGeo = new THREE.CylinderGeometry(0.05, 0.05, 1.45, 12);
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    metalness: 0.85,
    roughness: 0.2,
  });
  const corners: [number, number][] = [
    [-1.22, -0.92],
    [1.22, -0.92],
    [-1.22, 0.92],
    [1.22, 0.92],
  ];
  for (const [cx, cz] of corners) {
    const pillar = new THREE.Mesh(pillarGeo, brassMat);
    pillar.position.set(cx, 0.8, cz);
    pillar.castShadow = true;
    group.add(pillar);
  }

  // Ultra-clear translucent glass walls so vivid ball colors shine through unobstructed
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.05,
    metalness: 0.02,
    transmission: isSoftwareGl ? 0 : 0.86,
    transparent: true,
    opacity: isSoftwareGl ? 0.15 : 0.22,
    ior: 1.45,
    thickness: 0.12,
    depthWrite: false,
  });

  const frontBackGeo = new THREE.BoxGeometry(2.44, 1.32, 0.04);
  const frontWall = new THREE.Mesh(frontBackGeo, glassMat);
  frontWall.position.set(0, 0.8, 0.92);
  frontWall.renderOrder = 5;
  group.add(frontWall);

  const backWall = new THREE.Mesh(frontBackGeo, glassMat);
  backWall.position.set(0, 0.8, -0.92);
  backWall.renderOrder = 5;
  group.add(backWall);

  const sideGeo = new THREE.BoxGeometry(0.04, 1.32, 1.84);
  const leftWall = new THREE.Mesh(sideGeo, glassMat);
  leftWall.position.set(-1.22, 0.8, 0);
  leftWall.renderOrder = 5;
  group.add(leftWall);

  const rightWall = new THREE.Mesh(sideGeo, glassMat);
  rightWall.position.set(1.22, 0.8, 0);
  rightWall.renderOrder = 5;
  group.add(rightWall);

  // Top brass rim frame
  const rimFBGeo = new THREE.BoxGeometry(2.54, 0.05, 0.06);
  for (const zPos of [-0.92, 0.92]) {
    const rim = new THREE.Mesh(rimFBGeo, brassMat);
    rim.position.set(0, 1.5, zPos);
    group.add(rim);
  }
  const rimLRGeo = new THREE.BoxGeometry(0.06, 0.05, 1.9);
  for (const xPos of [-1.22, 1.22]) {
    const rim = new THREE.Mesh(rimLRGeo, brassMat);
    rim.position.set(xPos, 1.5, 0);
    group.add(rim);
  }

  return group;
}

export function createStudioPedestal(): THREE.Group {
  const group = new THREE.Group();

  const discGeo = new THREE.CylinderGeometry(3.8, 4.0, 0.18, 64);
  const discMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.72,
    metalness: 0.18,
  });
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.position.y = -0.09;
  disc.receiveShadow = true;
  group.add(disc);

  // Brass bevel trim ring
  const trimGeo = new THREE.TorusGeometry(3.81, 0.035, 12, 64);
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    metalness: 0.85,
    roughness: 0.25,
  });
  const trim = new THREE.Mesh(trimGeo, trimMat);
  trim.rotation.x = Math.PI / 2;
  trim.position.y = 0.0;
  group.add(trim);

  // Subtle top mat surface (y = 0.005 to prevent z-fighting)
  const matGeo = new THREE.CircleGeometry(3.65, 64);
  const matMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.85,
    metalness: 0.05,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const topMat = new THREE.Mesh(matGeo, matMat);
  topMat.rotation.x = -Math.PI / 2;
  topMat.position.y = 0.005;
  topMat.receiveShadow = true;
  group.add(topMat);

  return group;
}

export function disposeObject3D(root: THREE.Object3D): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
      obj.geometry?.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (!m) continue;
        if ('map' in m && m.map instanceof THREE.Texture) {
          m.map.dispose();
        }
        m.dispose();
      }
    }
  });
}
