import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Database, Cpu, Bot } from 'lucide-react';
import { GlobeMarker } from '../../types';

interface ParticleGlobeProps {
  markers: GlobeMarker[];
  activeMarkerId: string | null;
  onSelectMarker: (markerId: 'mcp' | 'skills' | 'agents') => void;
}

// =============================================================================
// Shaders for 3D Spherical Volume Particle AI Ecosystem
// - Dense spherical volume with crisp silhouette
// - 3 organic vertical capability zones (Blue -> Purple -> Orange)
// - True spherical depth perception (foreground larger & brighter, background softer)
// =============================================================================

const particleVertexShader = `
  precision highp float;

  attribute float aBaseRadius;
  attribute float aBaseSize;
  attribute float aIsKeyNode;
  attribute float aPhase;
  attribute float aLayerBand; // -1.0 (MCP Blue), 0.0 (Skills Purple), +1.0 (Agent Orange)
  attribute vec3  aCustomColor;

  uniform float uTime;
  uniform float uSphereRadius;
  uniform float uPixelRatio;

  varying vec3  vColor;
  varying float vAlpha;
  varying float vCoreGlow;
  varying float vIsKeyNode;

  void main() {
    vec3 basePos = position;

    // 1. Subtle, calm organic breathing (no fast jitter, pure volumetric rhythm)
    float breathAmplitude = aLayerBand < -0.5 ? 0.006 : (aLayerBand < 0.5 ? 0.010 : 0.013);
    float slowBreath = sin(uTime * 0.52 + aPhase * 6.28318) * breathAmplitude;
    vec3 deformedPos = basePos * (1.0 + slowBreath);

    // 2. Vertical capability color ecosystem using Customer Case Palette:
    // Palette:
    // - #2B6FF5: Primary Blue foundation (0.169, 0.435, 0.961)
    // - #2CC6E0: Cyan highlight / data nodes (0.173, 0.776, 0.878)
    // - #6C5BE6: Purple intelligence layer (0.424, 0.357, 0.902)
    // - #EF78A3: Pink energy highlight (0.937, 0.471, 0.639)
    // - #F4A556: Warm orange energy highlight (0.957, 0.647, 0.337)
    // - #3D97EC: Soft blue foundation (0.239, 0.592, 0.925)
    vec3 cBlueDeep   = vec3(0.169, 0.435, 0.961); // #2B6FF5
    vec3 cCyan       = vec3(0.173, 0.776, 0.878); // #2CC6E0
    vec3 cSoftBlue   = vec3(0.239, 0.592, 0.925); // #3D97EC
    vec3 cPurple     = vec3(0.424, 0.357, 0.902); // #6C5BE6
    vec3 cPink       = vec3(0.937, 0.471, 0.639); // #EF78A3
    vec3 cOrange     = vec3(0.957, 0.647, 0.337); // #F4A556

    float normY = basePos.y / uSphereRadius; // [-1.0, 1.0]

    vec3 col;
    if (normY < -0.18) {
      // Bottom Foundation Layer: Blue/Cyan dominant
      float t = smoothstep(-1.0, -0.18, normY);
      col = mix(cBlueDeep, cCyan, t);
      if (aPhase > 0.7) {
        col = mix(col, cSoftBlue, 0.4);
      }
    } else if (normY < 0.32) {
      // Middle Layer: Purple intelligence layer with soft cyan/pink blends
      float t = smoothstep(-0.18, 0.32, normY);
      col = mix(cSoftBlue, cPurple, 0.46 + t * 0.48);
      if (aPhase > 0.65) {
        col = mix(col, cPurple, 0.18);
      }
    } else {
      // Top Layer: Pink & Orange energy highlights
      float t = smoothstep(0.32, 1.0, normY);
      col = mix(cPurple, cOrange, 0.48 + t * 0.50);
      if (normY > 0.65 || aIsKeyNode > 0.5) {
        col = mix(col, cOrange, smoothstep(0.65, 1.0, normY) * 0.75);
      }
    }

    // Blend sampled customer-case palette color variations for rich optical depth
    col = mix(col, aCustomColor, 0.10);

    // 3. Periodic soft energy pulse
    float pulseWave = sin((normY * 2.0) - (uTime * 0.62) + aPhase * 2.5);
    float energyFlash = smoothstep(0.85, 1.0, pulseWave) * 0.28;
    col = mix(col, cCyan, energyFlash);

    // 4. Perspective Model-View Projection & True Spherical Depth
    vec4 mvPosition = modelViewMatrix * vec4(deformedPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float zDepth = -mvPosition.z;
    // Front vs Back factor (1.0 = nearest front pole, 0.0 = furthest back pole)
    float frontFactor = clamp((740.0 - zDepth) / 360.0, 0.0, 1.0);

    // Foreground / Background contrast: soft and premium, light atmosphere blend
    vec3 cAtmosphere = vec3(0.78, 0.86, 0.96);
    col = mix(cAtmosphere, col, 0.45 + frontFactor * 0.55);

    // Alpha modulation: Foreground particles pop softly, background is airy and unobtrusive
    float pulse = 0.88 + 0.12 * sin(uTime * 1.0 + aPhase * 6.28);
    if (aIsKeyNode > 0.5) {
      vAlpha = (0.75 + frontFactor * 0.25) * pulse;
    } else {
      float foundationPresence = aLayerBand < -0.5 ? 0.08 : 0.0;
      vAlpha = (0.22 + foundationPresence + frontFactor * 0.66) * pulse;
    }

    vColor = col;
    vCoreGlow = frontFactor;
    vIsKeyNode = aIsKeyNode;

    // Point Size scaling: foreground particles are larger and distinct, background smaller
    float layerScale = aLayerBand < -0.5 ? 1.08 : (aLayerBand > 0.5 && aIsKeyNode > 0.5 ? 1.18 : 1.0);
    float sizeMultiplier = (aIsKeyNode > 0.5 ? 2.1 : 1.0) * layerScale;
    float pSize = aBaseSize * sizeMultiplier * (0.55 + frontFactor * 0.85) * uPixelRatio * (460.0 / zDepth);
    gl_PointSize = max(1.5, min(24.0, pSize));
  }
`;

const particleFragmentShader = `
  precision highp float;

  varying vec3  vColor;
  varying float vAlpha;
  varying float vCoreGlow;
  varying float vIsKeyNode;

  void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);

    if (dist > 0.5) {
      discard;
    }

    // Gaussian soft-particle edge falloff
    float softEdge = smoothstep(0.5, 0.10, dist);
    float coreBright = smoothstep(0.22, 0.0, dist);

    vec3 finalColor = vColor;
    if (vIsKeyNode > 0.5) {
      // Hub nodes have a brilliant white-hot central nucleus
      finalColor = mix(finalColor, vec3(1.0, 1.0, 1.0), coreBright * 0.85 * vCoreGlow);
    } else {
      finalColor = mix(finalColor, finalColor * 1.2 + vec3(0.1, 0.12, 0.18), coreBright * 0.40 * vCoreGlow);
    }

    gl_FragColor = vec4(finalColor, vAlpha * softEdge);
  }
`;

// Shaders for sparse, delicate ecosystem synapses (strictly between key landmarks)
const lineVertexShader = `
  attribute vec3 aColor;
  attribute float aAlpha;
  attribute float aPhase;

  uniform float uTime;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float zDepth = -mvPosition.z;
    float frontFactor = clamp((740.0 - zDepth) / 360.0, 0.0, 1.0);

    // Subtle, slow pulse along sparse synapses
    float energyPulse = 0.72 + 0.28 * sin(uTime * 0.58 + aPhase * 6.28318);
    vAlpha = aAlpha * (0.20 + frontFactor * 0.80) * energyPulse;
  }
`;

const lineFragmentShader = `
  precision highp float;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    gl_FragColor = vec4(vColor, vAlpha);
  }
`;

export const ParticleGlobe: React.FC<ParticleGlobeProps> = ({
  markers,
  activeMarkerId,
  onSelectMarker,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);

  // Stationary default tilt state (NO continuous auto-rotation)
  const rotationState = useRef({
    rx: 0.08,
    ry: -0.22,
    isDragging: false,
    lastMouseX: 0,
    lastMouseY: 0,
    targetRy: -0.22,
    hasTarget: false,
  });

  const [hoveredLandmarkId, setHoveredLandmarkId] = useState<string | null>(null);
  const [landmarkScreenCoords, setLandmarkScreenCoords] = useState<
    {
      id: 'mcp' | 'skills' | 'agents';
      title: string;
      role: string;
      glowColor: string;
      x: number;
      y: number;
      z: number;
      scale: number;
      visible: boolean;
    }[]
  >([]);

  // Three.js References
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const globeGroupRef = useRef<THREE.Group | null>(null);
  const particleMaterialRef = useRef<THREE.ShaderMaterial | null>(null);
  const lineMaterialRef = useRef<THREE.ShaderMaterial | null>(null);

  // Initialize Living AI Ecosystem Particle Sphere
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 540;
    const height = container.clientHeight || 540;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(36, width / height, 10, 2000);
    camera.position.set(0, 0, 580);
    cameraRef.current = camera;

    // 2. WebGL Renderer with Alpha for Clean Light Theme
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    rendererRef.current = renderer;

    container.appendChild(renderer.domElement);

    // 3. Globe Group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);
    globeGroupRef.current = globeGroup;

    const sphereRadius = 185;

    // -------------------------------------------------------------------------
    // 4. Dense Spherical Volume Particle Generation
    // - 75% on crisp spherical shell: creates unmistakable round silhouette
    // - 25% inside volume: provides rich internal depth and substance
    // -------------------------------------------------------------------------
    const totalCount = 6800; // High particle density for rich spherical presence
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(totalCount * 3);
    const customColors = new Float32Array(totalCount * 3);
    const baseRadii = new Float32Array(totalCount);
    const baseSizes = new Float32Array(totalCount);
    const isKeyNodes = new Float32Array(totalCount);
    const phases = new Float32Array(totalCount);
    const layerBands = new Float32Array(totalCount);

    const keyNodes: { pos: THREE.Vector3; phase: number; y: number }[] = [];

    // Customer Case Palettes definition
    // colorful: #2B6FF5 #2CC6E0 #6C5BE6 #EF78A3 #F4A556 #3D97EC
    const colorfulPalette = [
      [0.169, 0.435, 0.961], // #2B6FF5
      [0.173, 0.776, 0.878], // #2CC6E0
      [0.424, 0.357, 0.902], // #6C5BE6
      [0.937, 0.471, 0.639], // #EF78A3
      [0.957, 0.647, 0.337], // #F4A556
      [0.239, 0.592, 0.925], // #3D97EC
    ];
    // dark: #162A46 #353A47 #592E2E #1F4A48 #2C3E50 #3A3149
    const darkPalette = [
      [0.086, 0.165, 0.275], // #162A46
      [0.208, 0.227, 0.278], // #353A47
      [0.349, 0.180, 0.180], // #592E2E
      [0.122, 0.290, 0.282], // #1F4A48
      [0.173, 0.243, 0.314], // #2C3E50
      [0.227, 0.192, 0.286], // #3A3149
    ];
    // inverse: #D8D0C1 #B8C4D1 #C89C85 #C9A87C #A7BFBF #947862
    const inversePalette = [
      [0.847, 0.816, 0.757], // #D8D0C1
      [0.722, 0.769, 0.820], // #B8C4D1
      [0.784, 0.612, 0.522], // #C89C85
      [0.788, 0.659, 0.486], // #C9A87C
      [0.655, 0.749, 0.749], // #A7BFBF
      [0.580, 0.471, 0.384], // #947862
    ];
    // palette4: #1E88E5 #293D23 #193C3C #5D4037 #00897B #BF360C #3D405B #795548 #0277BD
    const palette4 = [
      [0.118, 0.533, 0.898], // #1E88E5
      [0.161, 0.239, 0.137], // #293D23
      [0.098, 0.235, 0.235], // #193C3C
      [0.365, 0.251, 0.216], // #5D4037
      [0.000, 0.537, 0.482], // #00897B
      [0.749, 0.212, 0.047], // #BF360C
      [0.239, 0.251, 0.357], // #3D405B
      [0.475, 0.333, 0.282], // #795548
      [0.008, 0.467, 0.741], // #0277BD
    ];

    // Golden Ratio Fibonacci distribution for clean spherical surface coverage
    const goldenRatio = (1 + Math.sqrt(5)) / 2;

    for (let i = 0; i < totalCount; i++) {
      let r = sphereRadius;
      let x = 0, y = 0, z = 0;

      const isSurface = i < totalCount * 0.78; // 78% on shell for sharp spherical contour

      if (isSurface) {
        // Uniform spherical shell using Fibonacci spiral with slight micro-jitter
        const theta = 2 * Math.PI * i / goldenRatio;
        const phi = Math.acos(1 - 2 * (i + 0.5) / (totalCount * 0.78));

        // Tight shell thickness: 0.96R ~ 1.03R
        r = sphereRadius * (0.97 + (Math.random() - 0.5) * 0.06);

        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * Math.cos(phi);
        z = r * Math.sin(phi) * Math.sin(theta);
      } else {
        // Volumetric inner core particles
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);

        // Cubic root falloff so it smoothly fills the inner sphere
        const radFactor = 0.25 + 0.68 * Math.cbrt(Math.random());
        r = sphereRadius * radFactor;

        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * Math.cos(phi);
        z = r * Math.sin(phi) * Math.sin(theta);
      }

      positions[i * 3 + 0] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Keep every particle inside its semantic color family.
      const normY = y / sphereRadius;
      const semanticPalette = normY < -0.18
        ? [colorfulPalette[0], colorfulPalette[1], colorfulPalette[5]]
        : normY < 0.32
          ? [colorfulPalette[2], [0.365, 0.325, 0.855], [0.486, 0.408, 0.929]]
          : [colorfulPalette[4], [1.0, 0.731, 0.314], [0.929, 0.494, 0.286]];
      const chosenColor = semanticPalette[Math.floor(Math.random() * semanticPalette.length)];

      customColors[i * 3 + 0] = chosenColor[0];
      customColors[i * 3 + 1] = chosenColor[1];
      customColors[i * 3 + 2] = chosenColor[2];

      baseRadii[i] = r;
      phases[i] = Math.random();
      layerBands[i] = normY < -0.18 ? -1.0 : normY < 0.32 ? 0.0 : 1.0;

      // Particle Size Distribution:
      // 5% prominent glowing hub nodes, 28% medium body particles, 67% fine ambient dust
      const randType = Math.random();
      const keyNodeChance = normY < -0.18 ? 0.055 : normY < 0.32 ? 0.040 : 0.027;
      if (randType < keyNodeChance) {
        isKeyNodes[i] = 1.0;
        baseSizes[i] = normY >= 0.32
          ? 5.8 + Math.random() * 2.4
          : 4.6 + Math.random() * 2.0;
        keyNodes.push({ pos: new THREE.Vector3(x, y, z), phase: phases[i], y });
      } else if (randType < 0.33) {
        isKeyNodes[i] = 0.0;
        baseSizes[i] = 2.4 + Math.random() * 1.2;
      } else {
        isKeyNodes[i] = 0.0;
        baseSizes[i] = 1.3 + Math.random() * 0.8;
      }
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aCustomColor', new THREE.BufferAttribute(customColors, 3));
    geometry.setAttribute('aBaseRadius', new THREE.BufferAttribute(baseRadii, 1));
    geometry.setAttribute('aBaseSize', new THREE.BufferAttribute(baseSizes, 1));
    geometry.setAttribute('aIsKeyNode', new THREE.BufferAttribute(isKeyNodes, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aLayerBand', new THREE.BufferAttribute(layerBands, 1));

    const particleMaterial = new THREE.ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uSphereRadius: { value: sphereRadius },
        uPixelRatio: { value: dpr },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    particleMaterialRef.current = particleMaterial;

    const particleSystem = new THREE.Points(geometry, particleMaterial);
    globeGroup.add(particleSystem);

    // -------------------------------------------------------------------------
    // 5. Sparse semantic support paths: MCP -> Skills -> Agent
    // Short MCP links suggest a foundation; cross-layer links always travel upward.
    // -------------------------------------------------------------------------
    const linePositions: number[] = [];
    const lineColors: number[] = [];
    const lineAlphas: number[] = [];
    const linePhases: number[] = [];
    const energyPaths: {
      from: THREE.Vector3;
      to: THREE.Vector3;
      fromColor: THREE.Color;
      toColor: THREE.Color;
    }[] = [];

    const mcpBlue = new THREE.Color(0x2b6ff5);
    const mcpCyan = new THREE.Color(0x2cc6e0);
    const skillsPurple = new THREE.Color(0x6c5be6);
    const agentOrange = new THREE.Color(0xf4a556);
    const mcpNodes = keyNodes.filter((node) => node.y / sphereRadius < -0.18);
    const skillsNodes = keyNodes.filter(
      (node) => node.y / sphereRadius >= -0.18 && node.y / sphereRadius < 0.32
    );
    const agentNodes = keyNodes.filter((node) => node.y / sphereRadius >= 0.32);

    const addLine = (
      from: (typeof keyNodes)[number],
      to: (typeof keyNodes)[number],
      fromColor: THREE.Color,
      toColor: THREE.Color,
      alpha: number,
      carriesEnergy = false
    ) => {
      linePositions.push(from.pos.x, from.pos.y, from.pos.z, to.pos.x, to.pos.y, to.pos.z);
      lineColors.push(fromColor.r, fromColor.g, fromColor.b, toColor.r, toColor.g, toColor.b);
      lineAlphas.push(alpha, alpha);
      const phase = (from.phase + to.phase) * 0.5;
      linePhases.push(phase, phase);
      if (carriesEnergy) {
        energyPaths.push({
          from: from.pos.clone(),
          to: to.pos.clone(),
          fromColor: fromColor.clone(),
          toColor: toColor.clone(),
        });
      }
    };

    // A few short, nearly horizontal links make MCP read as a stable foundation.
    const usedFoundationNodes = new Set<number>();
    let foundationLinks = 0;
    for (let i = 0; i < mcpNodes.length && foundationLinks < 7; i++) {
      if (usedFoundationNodes.has(i)) continue;
      let nearestIndex = -1;
      let nearestDistance = Infinity;
      for (let j = i + 1; j < mcpNodes.length; j++) {
        if (usedFoundationNodes.has(j)) continue;
        const distance = mcpNodes[i].pos.distanceTo(mcpNodes[j].pos);
        const isHorizontal = Math.abs(mcpNodes[i].y - mcpNodes[j].y) < sphereRadius * 0.075;
        if (
          isHorizontal &&
          distance > sphereRadius * 0.12 &&
          distance < sphereRadius * 0.34 &&
          distance < nearestDistance
        ) {
          nearestDistance = distance;
          nearestIndex = j;
        }
      }
      if (nearestIndex >= 0) {
        addLine(mcpNodes[i], mcpNodes[nearestIndex], mcpBlue, mcpCyan, 0.17);
        usedFoundationNodes.add(i);
        usedFoundationNodes.add(nearestIndex);
        foundationLinks++;
      }
    }

    // Cross-layer links are sparse, directional, and matched by horizontal proximity.
    const connectLayersUpward = (
      sources: typeof keyNodes,
      targets: typeof keyNodes,
      maxLinks: number,
      fromColor: THREE.Color,
      toColor: THREE.Color
    ) => {
      if (!sources.length || !targets.length) return;
      const usedTargets = new Set<number>();
      const step = Math.max(1, Math.floor(sources.length / maxLinks));
      let added = 0;
      for (let sourceIndex = 0; sourceIndex < sources.length && added < maxLinks; sourceIndex += step) {
        const source = sources[sourceIndex];
        let bestIndex = -1;
        let bestScore = Infinity;
        for (let targetIndex = 0; targetIndex < targets.length; targetIndex++) {
          if (usedTargets.has(targetIndex)) continue;
          const target = targets[targetIndex];
          const rise = target.y - source.y;
          if (rise < sphereRadius * 0.22) continue;
          const dx = target.pos.x - source.pos.x;
          const dz = target.pos.z - source.pos.z;
          const horizontalDistance = Math.sqrt(dx * dx + dz * dz);
          const score = horizontalDistance + Math.abs(rise - sphereRadius * 0.48) * 0.32;
          if (horizontalDistance < sphereRadius * 0.62 && score < bestScore) {
            bestScore = score;
            bestIndex = targetIndex;
          }
        }
        if (bestIndex >= 0) {
          const target = targets[bestIndex];
          addLine(source, target, fromColor, toColor, 0.26, true);
          usedTargets.add(bestIndex);
          added++;
        }
      }
    };

    connectLayersUpward(mcpNodes, skillsNodes, 7, mcpCyan, skillsPurple);
    connectLayersUpward(skillsNodes, agentNodes, 6, skillsPurple, agentOrange);

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    lineGeometry.setAttribute('aColor', new THREE.Float32BufferAttribute(lineColors, 3));
    lineGeometry.setAttribute('aAlpha', new THREE.Float32BufferAttribute(lineAlphas, 1));
    lineGeometry.setAttribute('aPhase', new THREE.Float32BufferAttribute(linePhases, 1));

    const lineMaterial = new THREE.ShaderMaterial({
      vertexShader: lineVertexShader,
      fragmentShader: lineFragmentShader,
      uniforms: { uTime: { value: 0 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    lineMaterialRef.current = lineMaterial;

    const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
    globeGroup.add(lineSegments);

    // One restrained moving point per upward path communicates capability transfer.
    const energyPositions = new Float32Array(energyPaths.length * 3);
    const energyColors = new Float32Array(energyPaths.length * 3);
    const energyGeometry = new THREE.BufferGeometry();
    energyGeometry.setAttribute('position', new THREE.BufferAttribute(energyPositions, 3));
    energyGeometry.setAttribute('color', new THREE.BufferAttribute(energyColors, 3));
    const energyMaterial = new THREE.PointsMaterial({
      size: 4.2,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.76,
      vertexColors: true,
      depthWrite: false,
    });
    const energyPoints = new THREE.Points(energyGeometry, energyMaterial);
    globeGroup.add(energyPoints);
    // -------------------------------------------------------------------------
    // 6. Three Capability Landmarks (Organic Anchor Points)
    // 1. 盈米MCP (Bottom: Blue - AI可理解的金融数据)
    // 2. 盈米Skills (Middle: Purple - AI可执行的金融专业能力)
    // 3. 盈米智能体 (Upper: Orange - 面向真实业务场景的AI应用)
    // -------------------------------------------------------------------------
    const landmarkNodes = [
      {
        id: 'mcp' as const,
        title: '盈米MCP',
        role: 'AI可理解的金融数据',
        glowColor: 'from-blue-600 to-cyan-500',
        lat: -34, // Bottom area
        lng: 25,
      },
      {
        id: 'skills' as const,
        title: '盈米Skills',
        role: 'AI可执行的金融专业能力',
        glowColor: 'from-purple-600 to-indigo-500',
        lat: 6,   // Middle area
        lng: 135,
      },
      {
        id: 'agents' as const,
        title: '盈米智能体',
        role: '面向真实业务场景的AI应用',
        glowColor: 'from-orange-500 to-amber-500',
        lat: 44,  // Upper area
        lng: 235,
      },
    ];

    // -------------------------------------------------------------------------
    // 7. Render Loop (Living Continuous Rotation - Smooth & Cinematic)
    // -------------------------------------------------------------------------
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsedTime = clock.getElapsedTime();

      // Uniform updates for organic breathing and energy pulses
      if (particleMaterial) {
        particleMaterial.uniforms.uTime.value = elapsedTime;
      }
      if (lineMaterial) {
        lineMaterial.uniforms.uTime.value = elapsedTime;
      }

      // Slow, always-upward energy transfer: MCP -> Skills -> Agent.
      const energyPositionAttribute = energyGeometry.getAttribute('position') as THREE.BufferAttribute;
      const energyColorAttribute = energyGeometry.getAttribute('color') as THREE.BufferAttribute;
      energyPaths.forEach((path, index) => {
        const progress = (elapsedTime * 0.055 + index / Math.max(1, energyPaths.length)) % 1;
        const easedProgress = progress * progress * (3 - 2 * progress);
        const position = new THREE.Vector3().lerpVectors(path.from, path.to, easedProgress);
        const color = new THREE.Color().lerpColors(path.fromColor, path.toColor, easedProgress);
        energyPositionAttribute.setXYZ(index, position.x, position.y, position.z);
        energyColorAttribute.setXYZ(index, color.r, color.g, color.b);
      });
      energyPositionAttribute.needsUpdate = true;
      energyColorAttribute.needsUpdate = true;
      // Smooth continuous rotation & target alignment on marker selection
      const rot = rotationState.current;
      if (!rot.isDragging) {
        if (rot.hasTarget) {
          const diff = rot.targetRy - rot.ry;
          if (Math.abs(diff) > 0.002) {
            rot.ry += diff * Math.min(1.0, 3.2 * delta);
          } else {
            rot.hasTarget = false;
          }
        } else {
          // Smooth continuous cinematic rotation at ~3x speed (stable, non-chaotic)
          rot.ry += delta * 0.16;
        }
      }

      globeGroup.rotation.x = rot.rx;
      globeGroup.rotation.y = rot.ry;

      // Project Landmarks to 2D HTML Screen space
      if (camera && container) {
        globeGroup.updateMatrixWorld();
        const halfW = (container.clientWidth || 540) / 2;
        const halfH = (container.clientHeight || 540) / 2;

        const coords = landmarkNodes.map((node) => {
          const latRad = (node.lat * Math.PI) / 180;
          const lngRad = (node.lng * Math.PI) / 180;
          const nodeRadius = sphereRadius * 1.02;

          const localPos = new THREE.Vector3(
            nodeRadius * Math.cos(latRad) * Math.sin(lngRad),
            -nodeRadius * Math.sin(latRad),
            nodeRadius * Math.cos(latRad) * Math.cos(lngRad)
          );

          const worldPos = localPos.clone().applyMatrix4(globeGroup.matrixWorld);
          const ndc = worldPos.clone().project(camera);

          const screenX = ndc.x * halfW + halfW;
          const screenY = -ndc.y * halfH + halfH;
          const isVisible = ndc.z < 1.0 && worldPos.z > -40;
          const distToCam = camera.position.distanceTo(worldPos);
          const scale = Math.max(0.85, Math.min(1.15, 580 / distToCam));

          return {
            id: node.id,
            title: node.title,
            role: node.role,
            glowColor: node.glowColor,
            x: screenX,
            y: screenY,
            z: worldPos.z,
            scale,
            visible: isVisible,
          };
        });

        setLandmarkScreenCoords(coords);
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const newWidth = container.clientWidth || 540;
      const newHeight = container.clientHeight || 540;
      const newDpr = Math.min(window.devicePixelRatio || 1, 2);

      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();

      renderer.setSize(newWidth, newHeight);
      renderer.setPixelRatio(newDpr);

      if (particleMaterial) {
        particleMaterial.uniforms.uPixelRatio.value = newDpr;
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      lineGeometry.dispose();
      energyGeometry.dispose();
      particleMaterial.dispose();
      lineMaterial.dispose();
      energyMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  // Smoothly rotate globe towards selected marker on user click
  useEffect(() => {
    if (!activeMarkerId) return;
    const target = markers.find((m) => m.id === activeMarkerId);
    if (target) {
      const targetRad = -((target.longitude * Math.PI) / 180) - Math.PI / 2;
      rotationState.current.targetRy = targetRad;
      rotationState.current.hasTarget = true;
    }
  }, [activeMarkerId, markers]);

  // Subtle manual drag tilt (optional exploration)
  const handleMouseDown = (e: React.MouseEvent) => {
    rotationState.current.isDragging = true;
    rotationState.current.lastMouseX = e.clientX;
    rotationState.current.lastMouseY = e.clientY;
    rotationState.current.hasTarget = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!rotationState.current.isDragging) return;
    const deltaX = e.clientX - rotationState.current.lastMouseX;
    const deltaY = e.clientY - rotationState.current.lastMouseY;

    rotationState.current.ry += deltaX * 0.0025;
    rotationState.current.rx = Math.max(
      -0.35,
      Math.min(0.35, rotationState.current.rx + deltaY * 0.0025)
    );

    rotationState.current.lastMouseX = e.clientX;
    rotationState.current.lastMouseY = e.clientY;
  };

  const handleMouseUp = () => {
    rotationState.current.isDragging = false;
  };

  return (
    <div
      ref={containerRef}
      id="ecosystem-particle-globe"
      className="relative w-full aspect-square max-w-[540px] mx-auto flex items-center justify-center select-none cursor-grab active:cursor-grabbing group p-2"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* 1. Subtle Spherical Horizon Glow on Light Theme */}
      <div className="absolute w-[430px] h-[430px] rounded-full bg-radial from-blue-100/60 via-indigo-50/30 to-transparent blur-2xl pointer-events-none" />

      {/* 2. WebGL 3D Particle Sphere Canvas */}
      <div
        ref={mountRef}
        id="particle-network-mount"
        className="w-full h-full block relative z-10"
      />

      {/* 3. Small Glowing Integrated Node Labels */}
      <div className="absolute inset-0 pointer-events-none z-20">
        {landmarkScreenCoords.map((lm) => {
          if (!lm.visible) return null;

          const isActive = lm.id === activeMarkerId;
          const isHovered = lm.id === hoveredLandmarkId;
          const isFocused = isActive || isHovered;

          return (
            <div
              key={lm.id}
              id={`globe-landmark-${lm.id}`}
              style={{
                left: `${lm.x}px`,
                top: `${lm.y}px`,
                transform: `translate(-50%, -50%) scale(${lm.scale})`,
                opacity: lm.z > 0 ? 1 : Math.max(0.35, (lm.z + 40) / 40),
              }}
              className="absolute pointer-events-auto transition-transform duration-200"
            >
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectMarker(lm.id);
                }}
                onMouseEnter={() => setHoveredLandmarkId(lm.id)}
                onMouseLeave={() => setHoveredLandmarkId(null)}
                className="group flex flex-col items-center cursor-pointer"
              >
                {/* Glowing Node Core Pin */}
                <div className="relative flex items-center justify-center">
                  {/* Outer subtle luminous pulse */}
                  <span
                    className={`absolute rounded-full transition-all duration-500 ${
                      isFocused
                        ? lm.id === 'agents'
                          ? 'w-8 h-8 bg-orange-500/25 blur-xs animate-ping'
                          : lm.id === 'skills'
                          ? 'w-8 h-8 bg-purple-500/25 blur-xs animate-ping'
                          : 'w-8 h-8 bg-blue-500/25 blur-xs animate-ping'
                        : 'w-4 h-4 bg-blue-500/10'
                    }`}
                  />

                  {/* Core Glowing Pin */}
                  <span
                    className={`relative w-3 h-3 rounded-full border-2 border-white shadow-xs transition-transform duration-300 ${
                      isFocused ? 'scale-125' : 'scale-100'
                    } ${
                      lm.id === 'agents'
                        ? 'bg-gradient-to-tr from-amber-500 to-orange-500 ring-2 ring-orange-400/50 shadow-orange-500/50'
                        : lm.id === 'skills'
                        ? 'bg-gradient-to-tr from-indigo-500 to-purple-500 ring-2 ring-purple-400/50 shadow-purple-500/50'
                        : 'bg-gradient-to-tr from-blue-600 to-cyan-500 ring-2 ring-blue-400/50 shadow-blue-500/50'
                    }`}
                  />
                </div>

                {/* Compact Minimal Node Tag */}
                <div
                  className={`mt-1 px-2.5 py-0.5 rounded-full backdrop-blur-md transition-all duration-300 border flex items-center gap-1.5 shadow-2xs ${
                    isFocused
                      ? lm.id === 'agents'
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white border-orange-300 ring-2 ring-orange-300/60 shadow-orange-500/30'
                        : lm.id === 'skills'
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-purple-300 ring-2 ring-purple-300/60 shadow-purple-500/30'
                        : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-300 ring-2 ring-blue-300/60 shadow-blue-500/30'
                      : 'bg-white/95 text-slate-800 border-slate-200 hover:bg-white hover:border-slate-300'
                  }`}
                >
                  {/* Icon */}
                  {lm.id === 'mcp' && (
                    <Database className={`w-2.5 h-2.5 shrink-0 ${isFocused ? 'text-white' : 'text-blue-600'}`} />
                  )}
                  {lm.id === 'skills' && (
                    <Cpu className={`w-2.5 h-2.5 shrink-0 ${isFocused ? 'text-white' : 'text-purple-600'}`} />
                  )}
                  {lm.id === 'agents' && (
                    <Bot className={`w-2.5 h-2.5 shrink-0 ${isFocused ? 'text-white' : 'text-orange-500'}`} />
                  )}

                  {/* Title */}
                  <span className="text-[11px] font-bold tracking-tight whitespace-nowrap">
                    {lm.title}
                  </span>

                  {/* Role */}
                  <span
                    className={`text-[9.5px] pl-1 font-medium border-l whitespace-nowrap ${
                      isFocused
                        ? 'border-white/30 text-white/90'
                        : 'border-slate-200 text-slate-500'
                    }`}
                  >
                    {lm.role}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ParticleGlobe;
