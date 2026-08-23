import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

type CapabilityId = 'mcp' | 'skills' | 'agents';

interface TowerCapabilityModelProps {
  selectedMarkerId: CapabilityId;
  onSelectMarker: (markerId: CapabilityId) => void;
}

interface LayerDefinition {
  id: CapabilityId;
  label: string;
  color: string;
  top: string;
}

const STEP_ORDER: CapabilityId[] = ['mcp', 'skills', 'agents'];
const STEP_DURATION = 2500;
const LAYERS: LayerDefinition[] = [
  { id: 'agents', label: '盈米智能体', color: '#F4A556', top: '21%' },
  { id: 'skills', label: '盈米Skills', color: '#6C5BE6', top: '45%' },
  { id: 'mcp', label: '盈米MCP', color: '#2B6FF5', top: '69%' },
];

const particleVertexShader = `
  precision highp float;

  attribute vec3 aParticleColor;
  attribute float aLayer;
  attribute float aBuildOrder;
  attribute float aSize;
  attribute float aPhase;

  uniform vec3 uLayerProgress;
  uniform float uActiveLayer;
  uniform float uTime;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vCore;

  float layerProgress(float layer) {
    if (layer < 0.5) return uLayerProgress.x;
    if (layer < 1.5) return uLayerProgress.y;
    return uLayerProgress.z;
  }

  void main() {
    float progress = layerProgress(aLayer);
    float reveal = smoothstep(aBuildOrder - 0.065, aBuildOrder + 0.025, progress);
    float activeFocus = 1.0 - smoothstep(0.10, 0.55, abs(aLayer - uActiveLayer));

    vec3 animatedPosition = position;
    animatedPosition.y -= (1.0 - reveal) * (8.0 + aLayer * 2.5);
    float breathe = sin(uTime * 0.42 + aPhase * 6.28318) * (0.16 + aLayer * 0.05);
    animatedPosition += normalize(position + vec3(0.001)) * breathe;

    vec4 mvPosition = modelViewMatrix * vec4(animatedPosition, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depthScale = clamp(480.0 / max(280.0, -mvPosition.z), 0.72, 1.38);
    gl_PointSize = aSize * (0.88 + activeFocus * 0.22) * uPixelRatio * depthScale;

    float assemblyHead = smoothstep(0.0, 0.055, 0.055 - abs(progress - aBuildOrder));
    vColor = mix(aParticleColor, vec3(1.0), assemblyHead * 0.42 + activeFocus * 0.08);
    vAlpha = reveal * (0.43 + activeFocus * 0.46) * (0.92 + 0.08 * sin(uTime * 0.55 + aPhase * 6.28318));
    vCore = activeFocus;
  }
`;

const particleFragmentShader = `
  precision highp float;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vCore;

  void main() {
    vec2 point = gl_PointCoord - vec2(0.5);
    float distanceToCenter = length(point);
    if (distanceToCenter > 0.5) discard;

    float softEdge = smoothstep(0.50, 0.12, distanceToCenter);
    float core = smoothstep(0.18, 0.0, distanceToCenter);
    vec3 finalColor = mix(vColor, vec3(1.0), core * (0.22 + vCore * 0.18));
    gl_FragColor = vec4(finalColor, vAlpha * softEdge);
  }
`;

export const TowerCapabilityModel: React.FC<TowerCapabilityModelProps> = ({
  selectedMarkerId,
  onSelectMarker,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const selectedIdRef = useRef<CapabilityId>(selectedMarkerId);
  const onSelectRef = useRef(onSelectMarker);

  useEffect(() => {
    selectedIdRef.current = selectedMarkerId;
  }, [selectedMarkerId]);

  useEffect(() => {
    onSelectRef.current = onSelectMarker;
  }, [onSelectMarker]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const currentIndex = STEP_ORDER.indexOf(selectedIdRef.current);
      onSelectRef.current(STEP_ORDER[(currentIndex + 1) % STEP_ORDER.length]);
    }, STEP_DURATION);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 540;
    const height = mount.clientHeight || 540;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(33, width / height, 1, 1800);
    camera.position.set(315, 220, 475);
    camera.lookAt(0, 38, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const tower = new THREE.Group();
    tower.rotation.y = -0.38;
    scene.add(tower);

    const positions: number[] = [];
    const colors: number[] = [];
    const layers: number[] = [];
    const buildOrders: number[] = [];
    const sizes: number[] = [];
    const phases: number[] = [];

    const layerColors = [
      [new THREE.Color(0x2b6ff5), new THREE.Color(0x2cc6e0), new THREE.Color(0x3d97ec)],
      [new THREE.Color(0x5e55dc), new THREE.Color(0x6c5be6), new THREE.Color(0x8b7df0)],
      [new THREE.Color(0xe98645), new THREE.Color(0xf4a556), new THREE.Color(0xffba50)],
    ];

    const addParticle = (
      position: THREE.Vector3,
      layer: number,
      order: number,
      size = 3.2,
      colorVariant = 0
    ) => {
      const palette = layerColors[layer];
      const color = palette[colorVariant % palette.length];
      positions.push(position.x, position.y, position.z);
      colors.push(color.r, color.g, color.b);
      layers.push(layer);
      buildOrders.push(Math.max(0, Math.min(1, order)));
      sizes.push(size * (0.88 + Math.random() * 0.24));
      phases.push(Math.random());
    };

    // Each structural member is not a solid mesh: three particle strands accumulate into a beam.
    const addParticleBeam = (
      start: THREE.Vector3,
      end: THREE.Vector3,
      layer: number,
      orderStart: number,
      orderEnd: number,
      thickness = 1.5,
      spacing = 3.5
    ) => {
      const direction = end.clone().sub(start);
      const length = direction.length();
      const normalizedDirection = direction.clone().normalize();
      let side = normalizedDirection.clone().cross(new THREE.Vector3(0, 1, 0));
      if (side.lengthSq() < 0.001) side = new THREE.Vector3(1, 0, 0);
      side.normalize();
      const normal = normalizedDirection.clone().cross(side).normalize();
      const samples = Math.max(2, Math.ceil(length / spacing));
      const strandOffsets: [number, number][] = [[0, 0], [0.78, 0.34], [-0.62, -0.56]];

      for (let sample = 0; sample <= samples; sample++) {
        const t = sample / samples;
        const center = start.clone().lerp(end, t);
        strandOffsets.forEach(([sideOffset, normalOffset], strandIndex) => {
          const jitter = (Math.random() - 0.5) * 0.36;
          const particlePosition = center
            .clone()
            .addScaledVector(side, (sideOffset + jitter) * thickness)
            .addScaledVector(normal, (normalOffset - jitter * 0.35) * thickness);
          addParticle(
            particlePosition,
            layer,
            THREE.MathUtils.lerp(orderStart, orderEnd, t) + strandIndex * 0.002,
            3.0 + thickness * 0.28,
            strandIndex
          );
        });
      }
    };

    const addPerimeter = (
      widthValue: number,
      depthValue: number,
      y: number,
      layer: number,
      orderStart: number,
      orderEnd: number,
      thickness = 1.7
    ) => {
      const x = widthValue / 2;
      const z = depthValue / 2;
      const corners = [
        new THREE.Vector3(-x, y, -z), new THREE.Vector3(x, y, -z),
        new THREE.Vector3(x, y, z), new THREE.Vector3(-x, y, z),
      ];
      for (let index = 0; index < 4; index++) {
        const segmentStart = orderStart + (orderEnd - orderStart) * (index / 4);
        const segmentEnd = orderStart + (orderEnd - orderStart) * ((index + 1) / 4);
        addParticleBeam(corners[index], corners[(index + 1) % 4], layer, segmentStart, segmentEnd, thickness);
      }
    };

    const addPosts = (
      widthValue: number,
      depthValue: number,
      y0: number,
      y1: number,
      layer: number,
      orderStart: number,
      orderEnd: number
    ) => {
      const x = widthValue / 2;
      const z = depthValue / 2;
      const postLocations: [number, number][] = [
        [-x, -z], [0, -z], [x, -z], [x, 0],
        [x, z], [0, z], [-x, z], [-x, 0],
      ];
      postLocations.forEach(([px, pz], index) => {
        const stagger = (index / postLocations.length) * 0.08;
        addParticleBeam(
          new THREE.Vector3(px, y0, pz),
          new THREE.Vector3(px, y1, pz),
          layer,
          orderStart + stagger,
          orderEnd + stagger,
          1.9
        );
      });
    };

    // Flying-eave silhouette adapted from the reference's per-tier roof construction.
    const addParticleRoof = (
      widthValue: number,
      depthValue: number,
      eaveY: number,
      topY: number,
      layer: number,
      orderStart: number,
      orderEnd: number
    ) => {
      const outerWidth = widthValue * 1.27;
      const outerDepth = depthValue * 1.31;
      const innerWidth = widthValue * 0.70;
      const innerDepth = depthValue * 0.70;
      addPerimeter(outerWidth, outerDepth, eaveY, layer, orderStart, orderStart + 0.14, 1.9);
      addPerimeter(innerWidth, innerDepth, topY, layer, orderStart + 0.14, orderStart + 0.24, 1.45);

      const fractions = [-1, -0.5, 0, 0.5, 1];
      fractions.forEach((fraction, index) => {
        const edgeLift = Math.abs(fraction) * 4.5;
        const localStart = orderStart + 0.20 + index * 0.018;
        addParticleBeam(
          new THREE.Vector3(fraction * outerWidth / 2, eaveY + edgeLift, -outerDepth / 2),
          new THREE.Vector3(fraction * innerWidth / 2, topY, -innerDepth / 2),
          layer,
          localStart,
          orderEnd,
          1.25
        );
        addParticleBeam(
          new THREE.Vector3(fraction * outerWidth / 2, eaveY + edgeLift, outerDepth / 2),
          new THREE.Vector3(fraction * innerWidth / 2, topY, innerDepth / 2),
          layer,
          localStart + 0.014,
          orderEnd,
          1.25
        );
        addParticleBeam(
          new THREE.Vector3(-outerWidth / 2, eaveY + edgeLift, fraction * outerDepth / 2),
          new THREE.Vector3(-innerWidth / 2, topY, fraction * innerDepth / 2),
          layer,
          localStart + 0.028,
          orderEnd,
          1.25
        );
        addParticleBeam(
          new THREE.Vector3(outerWidth / 2, eaveY + edgeLift, fraction * outerDepth / 2),
          new THREE.Vector3(innerWidth / 2, topY, fraction * innerDepth / 2),
          layer,
          localStart + 0.042,
          orderEnd,
          1.25
        );
      });

      // Four gently raised tips make the pagoda silhouette legible without ornate architecture.
      const outerCorners: [number, number][] = [
        [-outerWidth / 2, -outerDepth / 2], [outerWidth / 2, -outerDepth / 2],
        [outerWidth / 2, outerDepth / 2], [-outerWidth / 2, outerDepth / 2],
      ];
      outerCorners.forEach(([x, z], index) => {
        addParticleBeam(
          new THREE.Vector3(x * 0.90, eaveY, z * 0.90),
          new THREE.Vector3(x * 1.055, eaveY + 7, z * 1.055),
          layer,
          orderEnd - 0.10 + index * 0.012,
          orderEnd,
          1.5
        );
      });
    };

    const addTier = (
      layer: number,
      widthValue: number,
      depthValue: number,
      baseY: number,
      postTopY: number,
      eaveY: number,
      roofTopY: number
    ) => {
      addPerimeter(widthValue * 1.04, depthValue * 1.04, baseY, layer, 0.02, 0.12, 2.1);
      addPerimeter(widthValue, depthValue, baseY + 7, layer, 0.10, 0.19, 1.55);
      addPosts(widthValue, depthValue, baseY + 4, postTopY, layer, 0.16, 0.44);
      addPerimeter(widthValue, depthValue, postTopY, layer, 0.42, 0.55, 2.0);
      addPerimeter(widthValue * 1.10, depthValue * 1.10, postTopY + 7, layer, 0.52, 0.62, 1.6);
      addParticleRoof(widthValue, depthValue, eaveY, roofTopY, layer, 0.58, 0.96);
    };

    // Three semantic tiers only: broad MCP, modular Skills, compact Agent + spire.
    addTier(0, 188, 126, -92, -45, -34, -9);
    addTier(1, 148, 98, -12, 34, 45, 68);
    addTier(2, 112, 74, 65, 105, 116, 138);

    // MCP data lattice inside the foundation.
    for (let index = -2; index <= 2; index++) {
      addParticleBeam(
        new THREE.Vector3(index * 30, -87, -51),
        new THREE.Vector3(index * 30, -87, 51),
        0,
        0.04 + (index + 2) * 0.012,
        0.18,
        0.85,
        4.2
      );
    }

    // Skills modules read as smaller rule/capability clusters within the timber-like frame.
    [-42, 0, 42].forEach((x, index) => {
      addParticleBeam(
        new THREE.Vector3(x, 0, -22),
        new THREE.Vector3(x, 27 + (index % 2) * 5, -22),
        1,
        0.28 + index * 0.035,
        0.52 + index * 0.025,
        1.2
      );
    });

    // Agent core is a sparse particle orb held inside the top tier.
    const coreCount = 180;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let index = 0; index < coreCount; index++) {
      const y = 1 - (index / (coreCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * index;
      const radius = 17.5;
      addParticle(
        new THREE.Vector3(
          Math.cos(theta) * radiusAtY * radius,
          91 + y * radius,
          Math.sin(theta) * radiusAtY * radius
        ),
        2,
        0.40 + (index / coreCount) * 0.20,
        index % 13 === 0 ? 5.2 : 3.4,
        index
      );
    }

    // Particle finial: mast plus narrowing discs, included in the third semantic layer.
    addParticleBeam(
      new THREE.Vector3(0, 136, 0),
      new THREE.Vector3(0, 190, 0),
      2,
      0.78,
      1.0,
      1.6,
      3.0
    );
    for (let ringIndex = 0; ringIndex < 5; ringIndex++) {
      const ringRadius = 16 - ringIndex * 2.3;
      const ringY = 146 + ringIndex * 8;
      const segments = 34;
      for (let segment = 0; segment < segments; segment++) {
        const angle = (segment / segments) * Math.PI * 2;
        addParticle(
          new THREE.Vector3(Math.cos(angle) * ringRadius, ringY, Math.sin(angle) * ringRadius),
          2,
          0.82 + ringIndex * 0.028 + (segment / segments) * 0.018,
          3.2,
          ringIndex + segment
        );
      }
    }
    addParticle(new THREE.Vector3(0, 193, 0), 2, 0.995, 7.2, 2);

    const towerGeometry = new THREE.BufferGeometry();
    towerGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    towerGeometry.setAttribute('aParticleColor', new THREE.Float32BufferAttribute(colors, 3));
    towerGeometry.setAttribute('aLayer', new THREE.Float32BufferAttribute(layers, 1));
    towerGeometry.setAttribute('aBuildOrder', new THREE.Float32BufferAttribute(buildOrders, 1));
    towerGeometry.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1));
    towerGeometry.setAttribute('aPhase', new THREE.Float32BufferAttribute(phases, 1));

    const towerMaterial = new THREE.ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      uniforms: {
        uLayerProgress: { value: new THREE.Vector3(0, 0, 0) },
        uActiveLayer: { value: 0 },
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const towerParticles = new THREE.Points(towerGeometry, towerMaterial);
    tower.add(towerParticles);

    // Six calm particles travel upward through the assembled capability stack.
    const flowCount = 6;
    const flowGeometry = new THREE.BufferGeometry();
    const flowPositions = new Float32Array(flowCount * 3);
    const flowColors = new Float32Array(flowCount * 3);
    flowGeometry.setAttribute('position', new THREE.BufferAttribute(flowPositions, 3));
    flowGeometry.setAttribute('color', new THREE.BufferAttribute(flowColors, 3));
    const flowMaterial = new THREE.PointsMaterial({
      size: 4.4,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.66,
      depthWrite: false,
    });
    const flowPoints = new THREE.Points(flowGeometry, flowMaterial);
    tower.add(flowPoints);

    const layerProgress = [0, 0, 0];
    const clock = new THREE.Clock();
    let previousActiveIndex = -1;
    let animationFrameId = 0;

    const blue = new THREE.Color(0x2cc6e0);
    const purple = new THREE.Color(0x6c5be6);
    const orange = new THREE.Color(0xf4a556);
    const temporaryColor = new THREE.Color();

    const animate = () => {
      animationFrameId = window.requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const activeIndex = STEP_ORDER.indexOf(selectedIdRef.current);

      if (activeIndex !== previousActiveIndex) {
        if (activeIndex === 0) {
          layerProgress[0] = 0;
          layerProgress[1] = 0;
          layerProgress[2] = 0;
        } else {
          for (let layerIndex = 0; layerIndex < activeIndex; layerIndex++) layerProgress[layerIndex] = 1;
          layerProgress[activeIndex] = 0;
          for (let layerIndex = activeIndex + 1; layerIndex < 3; layerIndex++) layerProgress[layerIndex] = 0;
        }
        previousActiveIndex = activeIndex;
      }

      for (let layerIndex = 0; layerIndex < 3; layerIndex++) {
        const target = layerIndex <= activeIndex ? 1 : 0;
        if (prefersReducedMotion) layerProgress[layerIndex] = target;
        else if (target > layerProgress[layerIndex]) {
          layerProgress[layerIndex] = Math.min(1, layerProgress[layerIndex] + delta * 0.78);
        } else {
          layerProgress[layerIndex] = Math.max(0, layerProgress[layerIndex] - delta * 2.2);
        }
      }

      towerMaterial.uniforms.uLayerProgress.value.set(
        layerProgress[0],
        layerProgress[1],
        layerProgress[2]
      );
      towerMaterial.uniforms.uActiveLayer.value = activeIndex;
      towerMaterial.uniforms.uTime.value = elapsed;

      const flowPositionAttribute = flowGeometry.getAttribute('position') as THREE.BufferAttribute;
      const flowColorAttribute = flowGeometry.getAttribute('color') as THREE.BufferAttribute;
      for (let index = 0; index < flowCount; index++) {
        const progress = (elapsed * 0.065 + index / flowCount) % 1;
        const y = -76 + progress * 220;
        const radius = 5 + Math.sin(progress * Math.PI) * 5;
        const angle = index * 2.1 + elapsed * 0.07;
        flowPositionAttribute.setXYZ(index, Math.cos(angle) * radius, y, Math.sin(angle) * radius);
        if (progress < 0.5) temporaryColor.lerpColors(blue, purple, progress * 2);
        else temporaryColor.lerpColors(purple, orange, (progress - 0.5) * 2);
        flowColorAttribute.setXYZ(index, temporaryColor.r, temporaryColor.g, temporaryColor.b);
      }
      flowPositionAttribute.needsUpdate = true;
      flowColorAttribute.needsUpdate = true;
      flowPoints.visible = activeIndex > 0;

      if (!prefersReducedMotion) tower.rotation.y += delta * 0.055;
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      const nextWidth = mount.clientWidth || 540;
      const nextHeight = mount.clientHeight || 540;
      const nextPixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
      renderer.setPixelRatio(nextPixelRatio);
      towerMaterial.uniforms.uPixelRatio.value = nextPixelRatio;
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mount);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      towerGeometry.dispose();
      towerMaterial.dispose();
      flowGeometry.dispose();
      flowMaterial.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      id="tower-capability-model"
      className="relative w-full aspect-square max-w-[540px] mx-auto select-none"
      aria-label="盈米AI能力塔：盈米MCP、盈米Skills与盈米智能体"
    >
      <div ref={mountRef} className="absolute inset-0 z-10" />

      <div className="absolute inset-0 z-20 pointer-events-none">
        {LAYERS.map((layer) => {
          const isActive = layer.id === selectedMarkerId;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => onSelectMarker(layer.id)}
              className="absolute left-[17%] right-[13%] h-[20%] -translate-y-1/2 pointer-events-auto cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60"
              style={{ top: layer.top }}
              aria-label={`查看${layer.label}`}
              aria-pressed={isActive}
            >
              <span
                className={`absolute right-0 top-1/2 -translate-y-1/2 rounded-full border bg-white/88 px-2.5 py-1 text-[11px] font-semibold tracking-tight shadow-sm backdrop-blur-md transition-all duration-500 ${
                  isActive ? 'translate-x-0 opacity-100' : 'translate-x-1 opacity-50'
                }`}
                style={{ color: layer.color, borderColor: `${layer.color}55` }}
              >
                {layer.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TowerCapabilityModel;