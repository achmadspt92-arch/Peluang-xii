import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCcw, Orbit, ChevronDown, ChevronUp, Box } from 'lucide-react';
import {
  DIE_TOP_ROTATIONS,
  createBall3D,
  createBallTexture,
  createCoin3D,
  createCoinFaceTexture,
  createDie3D,
  createDieFaceTexture,
  createGlassBox3D,
  createStudioPedestal,
  disposeObject3D,
} from './probabilityModels';

export type LabMode3D = 'sample-space' | 'urn' | 'venn';
export type ExperimentType3D = '2-coins' | '3-coins' | '1-die' | '2-dice';

export interface ProbabilityStage3DProps {
  labMode: LabMode3D;
  // Lab 1
  expType: ExperimentType3D;
  lastOutcome: string | null;
  lastMatched: boolean;
  rollTick: number;
  // Lab 2
  redBalls: number;
  blueBalls: number;
  greenBalls: number;
  withReplacement: boolean;
  drawResult: { first: string; second: string } | null;
  drawTick: number;
  // Lab 3
  vennA: number;
  vennB: number;
  effectiveIntersection: number;
  vennTotal: number;
  mutuallyExclusive: boolean;
}

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = dbg
      ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
      : String(gl.getParameter(gl.RENDERER));
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return true;
  }
}

interface Lab1ObjectAnim {
  group: THREE.Group;
  pivot: THREE.Group;
  kind: 'coin' | 'die';
  baseX: number;
  baseZ: number;
  startRot: THREE.Euler;
  targetRot: THREE.Euler;
  spinTurns: [number, number, number];
  ringMesh: THREE.Mesh;
}

interface Lab2DrawnAnim {
  group: THREE.Group;
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
}

interface Lab3Node {
  mesh: THREE.Mesh;
  targetPos: THREE.Vector3;
  targetColor: THREE.Color;
}

function parseLab1Outcomes(
  expType: ExperimentType3D,
  outcome: string | null
): Array<number | 'A' | 'G'> {
  if (expType === '2-coins') {
    if (!outcome || outcome.length < 2) return ['A', 'G'];
    return [outcome[0] === 'G' ? 'G' : 'A', outcome[1] === 'G' ? 'G' : 'A'];
  }
  if (expType === '3-coins') {
    if (!outcome || outcome.length < 3) return ['A', 'G', 'A'];
    return [
      outcome[0] === 'G' ? 'G' : 'A',
      outcome[1] === 'G' ? 'G' : 'A',
      outcome[2] === 'G' ? 'G' : 'A',
    ];
  }
  if (expType === '1-die') {
    const n = outcome ? Number(outcome) : 6;
    return [n >= 1 && n <= 6 ? n : 6];
  }
  // 2-dice
  if (!outcome) return [3, 4];
  const parts = outcome.replace(/[()]/g, '').split(',').map(Number);
  const d1 = parts[0] >= 1 && parts[0] <= 6 ? parts[0] : 3;
  const d2 = parts[1] >= 1 && parts[1] <= 6 ? parts[1] : 4;
  return [d1, d2];
}

function createLabLabelText(
  labMode: LabMode3D,
  expType: ExperimentType3D,
  lastOutcome: string | null,
  withReplacement: boolean,
  mutuallyExclusive: boolean
): string {
  if (labMode === 'sample-space') {
    const expName =
      expType === '2-coins'
        ? '2 Koin 3D'
        : expType === '3-coins'
          ? '3 Koin 3D'
          : expType === '1-die'
            ? '1 Dadu 3D'
            : '2 Dadu 3D';
    return lastOutcome ? `${expName} · Hasil: ${lastOutcome}` : `${expName} · Siap Dilempar`;
  }
  if (labMode === 'urn') {
    return `Kotak Kaca 3D · ${withReplacement ? 'Dengan Pengembalian' : 'Tanpa Pengembalian'}`;
  }
  return `Diagram Venn 3D · ${mutuallyExclusive ? 'Saling Lepas (A ∩ B = ∅)' : 'Tidak Saling Lepas'}`;
}

export const ProbabilityStage3D: React.FC<ProbabilityStage3DProps> = (props) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const propsRef = useRef(props);
  propsRef.current = props;

  const [contextLost, setContextLost] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [dockOpen, setDockOpen] = useState(true);
  const autoRotateRef = useRef(false);
  const resetCameraFnRef = useRef<(() => void) | null>(null);
  const rebuildTriggerRef = useRef<(() => void) | null>(null);
  const triggerRollRef = useRef<(() => void) | null>(null);
  const triggerDrawRef = useRef<(() => void) | null>(null);
  const updateVennTargetsRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const rect = container.getBoundingClientRect();
    const width = Math.max(Math.round(rect.width) || container.clientWidth, 320);
    const height = Math.max(Math.round(rect.height) || container.clientHeight, 260);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = !isSoftwareGl;
    if (!isSoftwareGl) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1222);
    scene.fog = new THREE.FogExp2(0x0b1222, 0.042);

    // Studio IBL environment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 4.2, 6.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.45, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.8;
    controls.maxDistance = 12;
    controls.minPolarAngle = 0.2;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.update();

    // 3-point lighting rig
    const keyLight = new THREE.DirectionalLight(0xfff6e5, 2.25);
    keyLight.position.set(4.5, 7.5, 4.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      keyLight.shadow.camera.left = -5;
      keyLight.shadow.camera.right = 5;
      keyLight.shadow.camera.top = 5;
      keyLight.shadow.camera.bottom = -5;
      keyLight.shadow.bias = -0.0008;
    }
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1e293b, 0.72);
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.85);
    rimLight.position.set(-5.2, 3.5, -4.5);
    scene.add(rimLight);

    // Ground pedestal (always present)
    const pedestal = createStudioPedestal();
    scene.add(pedestal);

    // Shared procedural textures (created once per renderer)
    const maxAniso = isSoftwareGl ? 1 : Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const dieTextures = [1, 2, 3, 4, 5, 6].map((v) => createDieFaceTexture(v, maxAniso));
    const coinTexA = createCoinFaceTexture('A', maxAniso);
    const coinTexG = createCoinFaceTexture('G', maxAniso);
    const ballTexM = createBallTexture('M', '#FF2442', maxAniso);
    const ballTexB = createBallTexture('B', '#00A8FF', maxAniso);
    const ballTexH = createBallTexture('H', '#00E676', maxAniso);

    // Active dynamic group for the current lab
    const stageRoot = new THREE.Group();
    scene.add(stageRoot);

    // Animation state containers (zero allocations in tick)
    let lab1Items: Lab1ObjectAnim[] = [];
    let lab1AnimProgress = 1;
    let lab2DrawnAnims: Lab2DrawnAnim[] = [];
    let lab2DrawProgress = 1;
    let lab3DiscA: THREE.Mesh | null = null;
    let lab3DiscB: THREE.Mesh | null = null;
    let lab3RingA: THREE.Mesh | null = null;
    let lab3RingB: THREE.Mesh | null = null;
    let lab3TargetXA = -0.82;
    let lab3TargetXB = 0.82;
    let lab3Nodes: Lab3Node[] = [];

    const setCameraPresetForMode = (mode: LabMode3D) => {
      if (mode === 'sample-space') {
        camera.position.set(0, 4.35, 5.15);
        controls.target.set(0, 0.35, 0);
      } else if (mode === 'urn') {
        camera.position.set(0, 3.8, 5.9);
        controls.target.set(0, 0.65, 0.2);
      } else {
        camera.position.set(0, 5.4, 5.1);
        controls.target.set(0, 0.25, 0);
      }
      controls.update();
    };

    resetCameraFnRef.current = () => {
      setCameraPresetForMode(propsRef.current.labMode);
    };

    const clearStageRoot = () => {
      lab1Items = [];
      lab2DrawnAnims = [];
      lab3DiscA = null;
      lab3DiscB = null;
      lab3RingA = null;
      lab3RingB = null;
      lab3Nodes = [];
      while (stageRoot.children.length > 0) {
        const child = stageRoot.children[0];
        stageRoot.remove(child);
        // Dispose geometries & non-shared materials cleanly
        child.traverse((obj) => {
          if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
            obj.geometry?.dispose();
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            for (const m of mats) {
              if (!m) continue;
              // Keep shared cached CanvasTextures alive across lab rebuilds
              m.dispose();
            }
          }
        });
      }
    };

    const getDieTargetEuler = (val: number): THREE.Euler => {
      const [rx, ry, rz] = DIE_TOP_ROTATIONS[val] || [0, 0, 0];
      return new THREE.Euler(rx, ry, rz);
    };

    const getCoinTargetEuler = (side: 'A' | 'G'): THREE.Euler => {
      return new THREE.Euler(side === 'A' ? 0 : Math.PI, 0, 0);
    };

    const buildStageForCurrentProps = () => {
      clearStageRoot();
      const p = propsRef.current;

      if (p.labMode === 'sample-space') {
        const values = parseLab1Outcomes(p.expType, p.lastOutcome);
        const count = values.length;
        const spacing = count === 3 ? 1.68 : count === 2 ? 1.85 : 0;

        values.forEach((val, idx) => {
          const x = (idx - (count - 1) / 2) * spacing;
          const z = 0;
          const isCoin = p.expType === '2-coins' || p.expType === '3-coins';
          const objGroup = isCoin
            ? createCoin3D(coinTexA, coinTexG)
            : createDie3D(dieTextures);
          const pivot = (objGroup.userData.pivot as THREE.Group) || objGroup;

          objGroup.position.set(x, 0, z);
          const targetEuler = isCoin
            ? getCoinTargetEuler(val as 'A' | 'G')
            : getDieTargetEuler(val as number);
          pivot.rotation.copy(targetEuler);
          stageRoot.add(objGroup);

          // Ground indicator ring under each die/coin
          const ringGeo = new THREE.RingGeometry(0.74, 0.84, 48);
          const ringMat = new THREE.MeshBasicMaterial({
            color: p.lastOutcome ? (p.lastMatched ? 0x10b981 : 0xf59e0b) : 0x38bdf8,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: p.lastOutcome ? 0.85 : 0.45,
          });
          const ringMesh = new THREE.Mesh(ringGeo, ringMat);
          ringMesh.rotation.x = -Math.PI / 2;
          ringMesh.position.set(x, 0.015, z);
          stageRoot.add(ringMesh);

          lab1Items.push({
            group: objGroup,
            pivot,
            kind: isCoin ? 'coin' : 'die',
            baseX: x,
            baseZ: z,
            startRot: targetEuler.clone(),
            targetRot: targetEuler.clone(),
            spinTurns: [2, 1, 1],
            ringMesh,
          });
        });
        lab1AnimProgress = 1;
      } else if (p.labMode === 'urn') {
        const boxGroup = createGlassBox3D(isSoftwareGl);
        boxGroup.position.set(0, 0, -0.48);
        stageRoot.add(boxGroup);

        // Two brass display stands in front of the glass box
        const standPositions = [-0.85, 0.85];
        for (const sx of standPositions) {
          const standGeo = new THREE.CylinderGeometry(0.32, 0.38, 0.14, 24);
          const standMat = new THREE.MeshStandardMaterial({
            color: 0xd97706,
            metalness: 0.85,
            roughness: 0.25,
          });
          const stand = new THREE.Mesh(standGeo, standMat);
          stand.position.set(sx, 0.07, 1.35);
          stand.castShadow = true;
          stand.receiveShadow = true;
          stageRoot.add(stand);
        }

        // Build ball specs
        const ballSpecs: Array<{ name: string; letter: string; color: number; tex: THREE.CanvasTexture }> = [];
        for (let i = 0; i < p.redBalls; i++) {
          ballSpecs.push({ name: 'Merah', letter: 'M', color: 0xff2442, tex: ballTexM });
        }
        for (let i = 0; i < p.blueBalls; i++) {
          ballSpecs.push({ name: 'Biru', letter: 'B', color: 0x00a8ff, tex: ballTexB });
        }
        for (let i = 0; i < p.greenBalls; i++) {
          ballSpecs.push({ name: 'Hijau', letter: 'H', color: 0x00e676, tex: ballTexH });
        }

        // If drawn without replacement, skip up to 2 matching spheres from inside the box
        const hiddenCounts: Record<string, number> = { Merah: 0, Biru: 0, Hijau: 0 };
        if (p.drawResult && !p.withReplacement) {
          hiddenCounts[p.drawResult.first] = (hiddenCounts[p.drawResult.first] || 0) + 1;
          hiddenCounts[p.drawResult.second] = (hiddenCounts[p.drawResult.second] || 0) + 1;
        }

        let placedIdx = 0;
        for (const spec of ballSpecs) {
          if (hiddenCounts[spec.name] > 0) {
            hiddenCounts[spec.name] -= 1;
            continue;
          }
          const col = placedIdx % 4;
          const row = Math.floor(placedIdx / 4) % 3;
          const layer = Math.floor(placedIdx / 12);
          const bx = (col - 1.5) * 0.52;
          const by = 0.14 + layer * 0.45;
          const bz = -0.48 + (row - 1) * 0.5;

          const bGroup = createBall3D(spec.letter, spec.color, spec.tex);
          bGroup.position.set(bx, by, bz);
          stageRoot.add(bGroup);
          placedIdx++;
        }

        // Drawn balls placed on the front display stands
        if (p.drawResult) {
          const picks = [p.drawResult.first, p.drawResult.second];
          picks.forEach((colorName, idx) => {
            const letter = colorName === 'Merah' ? 'M' : colorName === 'Biru' ? 'B' : 'H';
            const colorHex =
              colorName === 'Merah' ? 0xff2442 : colorName === 'Biru' ? 0x00a8ff : 0x00e676;
            const tex =
              colorName === 'Merah' ? ballTexM : colorName === 'Biru' ? ballTexB : ballTexH;

            const drawnGroup = createBall3D(letter, colorHex, tex);
            const endPos = new THREE.Vector3(idx === 0 ? -0.85 : 0.85, 0.14, 1.35);
            const startPos = new THREE.Vector3(idx === 0 ? -0.4 : 0.4, 0.9, -0.48);
            drawnGroup.position.copy(endPos);
            stageRoot.add(drawnGroup);
            lab2DrawnAnims.push({ group: drawnGroup, startPos, endPos });
          });
        }
        lab2DrawProgress = 1;
      } else {
        // Lab 3: 3D Venn Spatial Plinth + 2 Translucent Event Discs + 20 Sample Nodes
        const plinthGeo = new THREE.BoxGeometry(5.6, 0.14, 3.6);
        const plinthMat = new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          roughness: 0.65,
          metalness: 0.2,
        });
        const plinth = new THREE.Mesh(plinthGeo, plinthMat);
        plinth.position.set(0, 0.07, 0);
        plinth.receiveShadow = true;
        stageRoot.add(plinth);

        const borderEdges = new THREE.EdgesGeometry(plinthGeo);
        const borderLine = new THREE.LineSegments(
          borderEdges,
          new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.6 })
        );
        borderLine.position.set(0, 0.07, 0);
        stageRoot.add(borderLine);

        lab3TargetXA = p.mutuallyExclusive ? -1.42 : -0.82;
        lab3TargetXB = p.mutuallyExclusive ? 1.42 : 0.82;

        const discGeo = new THREE.CylinderGeometry(1.38, 1.38, 0.08, 48);
        const discMatA = new THREE.MeshStandardMaterial({
          color: 0x0284c7,
          transparent: true,
          opacity: 0.34,
          roughness: 0.35,
          depthWrite: false,
        });
        lab3DiscA = new THREE.Mesh(discGeo, discMatA);
        lab3DiscA.position.set(lab3TargetXA, 0.18, 0);
        lab3DiscA.renderOrder = 3;
        stageRoot.add(lab3DiscA);

        const discMatB = new THREE.MeshStandardMaterial({
          color: 0xe11d48,
          transparent: true,
          opacity: 0.34,
          roughness: 0.35,
          depthWrite: false,
        });
        lab3DiscB = new THREE.Mesh(discGeo.clone(), discMatB);
        lab3DiscB.position.set(lab3TargetXB, 0.21, 0);
        lab3DiscB.renderOrder = 4;
        stageRoot.add(lab3DiscB);

        const ringGeo = new THREE.TorusGeometry(1.38, 0.032, 12, 64);
        lab3RingA = new THREE.Mesh(
          ringGeo,
          new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.4, roughness: 0.3 })
        );
        lab3RingA.rotation.x = Math.PI / 2;
        lab3RingA.position.set(lab3TargetXA, 0.22, 0);
        stageRoot.add(lab3RingA);

        lab3RingB = new THREE.Mesh(
          ringGeo.clone(),
          new THREE.MeshStandardMaterial({ color: 0xf43f5e, metalness: 0.4, roughness: 0.3 })
        );
        lab3RingB.rotation.x = Math.PI / 2;
        lab3RingB.position.set(lab3TargetXB, 0.25, 0);
        stageRoot.add(lab3RingB);

        // Create 20 sample-point spheres in S
        const sphereGeo = new THREE.SphereGeometry(0.14, 18, 18);
        for (let i = 0; i < p.vennTotal; i++) {
          const mat = new THREE.MeshStandardMaterial({
            color: 0x94a3b8,
            roughness: 0.25,
            metalness: 0.2,
          });
          const mesh = new THREE.Mesh(sphereGeo.clone(), mat);
          mesh.castShadow = true;
          mesh.position.set(0, 0.32, 0);
          stageRoot.add(mesh);
          lab3Nodes.push({
            mesh,
            targetPos: new THREE.Vector3(0, 0.32, 0),
            targetColor: new THREE.Color(0x94a3b8),
          });
        }
        updateVennTargets();
        // Snap immediately on first build
        for (const node of lab3Nodes) {
          node.mesh.position.copy(node.targetPos);
          (node.mesh.material as THREE.MeshStandardMaterial).color.copy(node.targetColor);
        }
      }
    };

    const updateVennTargets = () => {
      const p = propsRef.current;
      if (p.labMode !== 'venn' || lab3Nodes.length === 0) return;

      lab3TargetXA = p.mutuallyExclusive ? -1.42 : -0.82;
      lab3TargetXB = p.mutuallyExclusive ? 1.42 : 0.82;

      const interCount = Math.max(0, Math.min(p.effectiveIntersection, p.vennA, p.vennB));
      const onlyA = Math.max(0, p.vennA - interCount);
      const onlyB = Math.max(0, p.vennB - interCount);
      const totalUnion = Math.min(p.vennTotal, onlyA + onlyB + interCount);
      const outsideCount = Math.max(0, p.vennTotal - totalUnion);

      const layoutCluster = (
        count: number,
        centerX: number,
        centerZ: number,
        radiusSpread: number,
        startIdx: number,
        hexColor: number
      ): number => {
        for (let k = 0; k < count; k++) {
          const idx = startIdx + k;
          if (idx >= lab3Nodes.length) break;
          const angle = count <= 1 ? 0 : (k / count) * Math.PI * 2;
          const r = count <= 1 ? 0 : radiusSpread * (0.45 + 0.55 * ((k % 2) * 0.5 + 0.5));
          const px = centerX + Math.cos(angle) * r;
          const pz = centerZ + Math.sin(angle) * r;
          lab3Nodes[idx].targetPos.set(px, 0.34, pz);
          lab3Nodes[idx].targetColor.setHex(hexColor);
        }
        return startIdx + count;
      };

      let cursor = 0;
      // Only A nodes
      cursor = layoutCluster(
        onlyA,
        p.mutuallyExclusive ? -1.42 : -1.35,
        0,
        0.55,
        cursor,
        0x38bdf8
      );
      // Intersection A ∩ B nodes
      cursor = layoutCluster(interCount, 0, 0, 0.36, cursor, 0xfacc15);
      // Only B nodes
      cursor = layoutCluster(
        onlyB,
        p.mutuallyExclusive ? 1.42 : 1.35,
        0,
        0.55,
        cursor,
        0xf43f5e
      );
      // Outside A ∪ B nodes along bottom edge of S plinth
      for (let k = 0; k < outsideCount; k++) {
        const idx = cursor + k;
        if (idx >= lab3Nodes.length) break;
        const px = -2.25 + (k % 10) * 0.5;
        const pz = k < 10 ? 1.45 : -1.45;
        lab3Nodes[idx].targetPos.set(px, 0.28, pz);
        lab3Nodes[idx].targetColor.setHex(0x64748b);
      }
    };

    const triggerLab1Roll = () => {
      const p = propsRef.current;
      if (p.labMode !== 'sample-space' || lab1Items.length === 0) return;
      const values = parseLab1Outcomes(p.expType, p.lastOutcome);
      lab1Items.forEach((item, idx) => {
        const val = values[idx];
        item.startRot.copy(item.pivot.rotation);
        item.targetRot.copy(
          item.kind === 'coin'
            ? getCoinTargetEuler(val as 'A' | 'G')
            : getDieTargetEuler(val as number)
        );
        item.spinTurns = [2 + (idx % 2), 1 + idx, 1];
        const ringMat = item.ringMesh.material as THREE.MeshBasicMaterial;
        ringMat.color.setHex(p.lastMatched ? 0x10b981 : 0xf59e0b);
        ringMat.opacity = 0.9;
      });
      lab1AnimProgress = 0;
    };

    const triggerLab2Draw = () => {
      buildStageForCurrentProps();
      lab2DrawProgress = 0;
    };

    rebuildTriggerRef.current = () => {
      buildStageForCurrentProps();
      setCameraPresetForMode(propsRef.current.labMode);
    };
    triggerRollRef.current = triggerLab1Roll;
    triggerDrawRef.current = triggerLab2Draw;
    updateVennTargetsRef.current = updateVennTargets;

    buildStageForCurrentProps();
    setCameraPresetForMode(propsRef.current.labMode);

    const syncRendererSize = (wRaw: number, hRaw: number) => {
      const w = Math.max(Math.round(wRaw), 200);
      const h = Math.max(Math.round(hRaw), 200);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    // ResizeObserver for responsive container
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      syncRendererSize(entry.contentRect.width, entry.contentRect.height);
    });
    resizeObserver.observe(container);

    // Sync once after initial frame layout (e.g. AnimatePresence transition)
    const syncRaf = window.requestAnimationFrame(() => {
      const r = container.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        syncRendererSize(r.width, r.height);
      }
    });

    // Animation loop (strictly guarded for software WebGL vs GPU)
    let disposed = false;
    let rafId = 0;
    let timerId = 0;
    let lastTime = performance.now();

    const gl2 = isSoftwareGl
      ? (renderer.getContext() as WebGL2RenderingContext)
      : null;

    const afterDraw = (cb: () => void) => {
      if (disposed) return;
      if (gl2 && typeof gl2.fenceSync === 'function') {
        const fence = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (fence) {
          gl2.flush();
          gl2.deleteSync(fence);
        }
      }
      timerId = window.setTimeout(cb, 80);
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Smooth orbit auto-rotate (only when user enabled on hardware GPU)
      controls.autoRotate = !isSoftwareGl && autoRotateRef.current;
      controls.autoRotateSpeed = 1.4;
      controls.update();

      const mode = propsRef.current.labMode;

      if (mode === 'sample-space' && lab1AnimProgress < 1) {
        lab1AnimProgress = Math.min(1, lab1AnimProgress + dt * 1.45);
        const eased = 1 - Math.pow(1 - lab1AnimProgress, 3);
        const bounceY = Math.sin(lab1AnimProgress * Math.PI) * 1.45;

        for (const item of lab1Items) {
          item.group.position.set(item.baseX, bounceY, item.baseZ);
          item.pivot.rotation.x = THREE.MathUtils.lerp(
            item.startRot.x,
            item.targetRot.x + item.spinTurns[0] * Math.PI * 2,
            eased
          );
          item.pivot.rotation.y = THREE.MathUtils.lerp(
            item.startRot.y,
            item.targetRot.y + item.spinTurns[1] * Math.PI * 2,
            eased
          );
          item.pivot.rotation.z = THREE.MathUtils.lerp(
            item.startRot.z,
            item.targetRot.z + item.spinTurns[2] * Math.PI * 2,
            eased
          );
          if (lab1AnimProgress >= 1) {
            item.group.position.y = 0;
            item.pivot.rotation.copy(item.targetRot);
          }
        }
      } else if (mode === 'urn' && lab2DrawProgress < 1) {
        lab2DrawProgress = Math.min(1, lab2DrawProgress + dt * 1.35);
        const eased = 1 - Math.pow(1 - lab2DrawProgress, 3);
        const arcY = Math.sin(lab2DrawProgress * Math.PI) * 1.35;
        for (const anim of lab2DrawnAnims) {
          anim.group.position.lerpVectors(anim.startPos, anim.endPos, eased);
          anim.group.position.y += arcY;
          anim.group.rotation.y = eased * Math.PI * 2;
        }
      } else if (mode === 'venn') {
        const lambda = isSoftwareGl ? 18 : 7.5;
        if (lab3DiscA && lab3RingA) {
          lab3DiscA.position.x = THREE.MathUtils.damp(
            lab3DiscA.position.x,
            lab3TargetXA,
            lambda,
            dt
          );
          lab3RingA.position.x = lab3DiscA.position.x;
        }
        if (lab3DiscB && lab3RingB) {
          lab3DiscB.position.x = THREE.MathUtils.damp(
            lab3DiscB.position.x,
            lab3TargetXB,
            lambda,
            dt
          );
          lab3RingB.position.x = lab3DiscB.position.x;
        }
        for (const node of lab3Nodes) {
          node.mesh.position.x = THREE.MathUtils.damp(
            node.mesh.position.x,
            node.targetPos.x,
            lambda,
            dt
          );
          node.mesh.position.y = THREE.MathUtils.damp(
            node.mesh.position.y,
            node.targetPos.y,
            lambda,
            dt
          );
          node.mesh.position.z = THREE.MathUtils.damp(
            node.mesh.position.z,
            node.targetPos.z,
            lambda,
            dt
          );
          (node.mesh.material as THREE.MeshStandardMaterial).color.lerp(
            node.targetColor,
            Math.min(1, dt * 8)
          );
        }
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      timerId = window.setTimeout(tick, 30);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(syncRaf);
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();

      disposeObject3D(scene);
      dieTextures.forEach((t) => t.dispose());
      coinTexA.dispose();
      coinTexG.dispose();
      ballTexM.dispose();
      ballTexB.dispose();
      ballTexH.dispose();
      envRT.dispose();
      renderer.dispose();
    };
  }, []);

  // Rebuild 3D geometry when lab mode, experiment type, or ball counts change
  useEffect(() => {
    rebuildTriggerRef.current?.();
  }, [props.labMode, props.expType, props.redBalls, props.blueBalls, props.greenBalls, props.withReplacement]);

  // Animate Lab 1 dice/coins roll
  useEffect(() => {
    if (props.rollTick > 0) {
      triggerRollRef.current?.();
    }
  }, [props.rollTick]);

  // Animate Lab 2 ball draw
  useEffect(() => {
    if (props.drawTick > 0) {
      triggerDrawRef.current?.();
    }
  }, [props.drawTick]);

  // Smoothly update Lab 3 Venn sphere targets
  useEffect(() => {
    updateVennTargetsRef.current?.();
  }, [props.vennA, props.vennB, props.effectiveIntersection, props.mutuallyExclusive]);

  const statusText = createLabLabelText(
    props.labMode,
    props.expType,
    props.lastOutcome,
    props.withReplacement,
    props.mutuallyExclusive
  );

  return (
    <div className="relative w-full h-[320px] sm:h-[370px] rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-inner select-none">
      {/* Dedicated empty Three.js canvas mount */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top-left informational badge (solid alpha, NO backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-3 left-3 max-w-[85%] rounded-lg bg-slate-900/90 border border-slate-700/80 px-3 py-1.5 text-xs text-slate-100 flex items-center gap-2">
        <Box className="w-3.5 h-3.5 text-amber-400 shrink-0" />
        <span className="font-semibold truncate">{statusText}</span>
      </div>

      {/* Top-right interaction hint */}
      <div className="pointer-events-none hidden sm:flex absolute top-3 right-3 rounded-lg bg-slate-900/90 border border-slate-700/80 px-2.5 py-1 text-[11px] font-medium text-slate-300">
        Seret untuk putar · Gulir untuk zoom
      </div>

      {/* Collapsible bottom-right camera control dock (NO backdrop-blur) */}
      <div className="absolute bottom-3 right-3 rounded-xl bg-slate-900/90 border border-slate-700/80 p-1.5 flex items-center gap-1.5 shadow-lg">
        {dockOpen && (
          <>
            <button
              type="button"
              onClick={() => resetCameraFnRef.current?.()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold cursor-pointer"
              title="Reset posisi kamera"
            >
              <RotateCcw className="w-3.5 h-3.5 text-sky-400" />
              <span>Reset Kamera</span>
            </button>
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                autoRotate
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
              }`}
              title="Putar kamera otomatis"
            >
              <Orbit className="w-3.5 h-3.5" />
              <span>{autoRotate ? 'Putar: Aktif' : 'Putar Otomatis'}</span>
            </button>
          </>
        )}
        <button
          type="button"
          onClick={() => setDockOpen((o) => !o)}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
          aria-label={dockOpen ? 'Tutup kontrol kamera' : 'Buka kontrol kamera'}
        >
          {dockOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>
      </div>

      {/* WebGL context loss recovery overlay */}
      {contextLost && (
        <div className="absolute inset-0 bg-slate-950/95 flex flex-col items-center justify-center p-6 text-center text-white space-y-2">
          <p className="text-sm font-bold text-amber-300">
            Konteks 3D WebGL Terputus Sementara
          </p>
          <p className="text-xs text-slate-300 max-w-sm">
            Muat ulang halaman atau ganti tab laboratorium untuk menginisialisasi ulang tampilan 3D.
          </p>
        </div>
      )}
    </div>
  );
};
