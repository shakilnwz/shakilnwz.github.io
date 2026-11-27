import * as THREE from 'three';
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js';
import {
    PARTICLE_FRAGMENT_SHADER,
    PARTICLE_VERTEX_SHADER,
} from './shaders/particle';
import {
    SPECIMEN_FRAGMENT_SHADER,
    SPECIMEN_VERTEX_SHADER,
    WIREFRAME_FRAGMENT_SHADER,
    WIREFRAME_VERTEX_SHADER,
} from './shaders/specimen';
import type { RouteStageState, ScrollStageState } from './types';

export const GLTF_ASSET_URL = '/models/sn-logo.glb';
export const CAMERA_FOV = 38;
export const CAMERA_Z = 8.4;

export type SharedUniforms = {
    uTime: { value: number };
    uTopology: { value: number };
    uHarmonic: { value: number };
    uVector: { value: number };
    uResonance: { value: number };
    uFrequency: { value: number };
    uAmplitude: { value: number };
    uAccentMix: { value: number };
    uScatter: { value: number };
    uOpacity: { value: number };
    uWireframeMix: { value: number };
    uWireframeOpacity: { value: number };
    uParticleOpacity: { value: number };
    uPixelRatio: { value: number };
    uPointer: { value: THREE.Vector2 };
};

export function clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
}

export function lerp(a: number, b: number, t: number): number {
    return a + (b - a) * t;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
}

export function createSharedUniforms(
    pixelRatio: number,
    accentMix: number
): SharedUniforms {
    return {
        uTime: { value: 0 },
        uTopology: { value: 1 },
        uHarmonic: { value: 0 },
        uVector: { value: 0 },
        uResonance: { value: 0.42 },
        uFrequency: { value: 3.4 },
        uAmplitude: { value: 0.032 },
        uAccentMix: { value: accentMix },
        uScatter: { value: 0 },
        uOpacity: { value: 0 },
        uWireframeMix: { value: 0 },
        uWireframeOpacity: { value: 0 },
        uParticleOpacity: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uPointer: { value: new THREE.Vector2(0, 0) },
    };
}

export function createAmbientUniforms() {
    return {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uPulse: { value: 0 },
        uAccent: { value: 0.35 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uPulseOrigin: { value: new THREE.Vector2(0, 0) },
    };
}

export function sampleSurfacePoints(
    mesh: THREE.Mesh,
    count: number
): THREE.BufferGeometry {
    const sampler = new MeshSurfaceSampler(mesh).build();
    const positions = new Float32Array(count * 3);
    const normals = new Float32Array(count * 3);
    const tempPos = new THREE.Vector3();
    const tempNorm = new THREE.Vector3();

    for (let i = 0; i < count; i += 1) {
        sampler.sample(tempPos, tempNorm);
        const offset = i * 3;
        positions[offset] = tempPos.x;
        positions[offset + 1] = tempPos.y;
        positions[offset + 2] = tempPos.z;
        normals[offset] = tempNorm.x;
        normals[offset + 1] = tempNorm.y;
        normals[offset + 2] = tempNorm.z;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    return geometry;
}

export function buildEmblemPart(
    sourceMesh: THREE.Mesh,
    isBlade: boolean,
    sharedUniforms: SharedUniforms
) {
    const group = new THREE.Group();
    const disposables: Array<{ dispose: () => void }> = [];

    const solidGeo = sourceMesh.geometry;
    disposables.push(solidGeo);

    const solidMaterial = new THREE.ShaderMaterial({
        vertexShader: SPECIMEN_VERTEX_SHADER,
        fragmentShader: SPECIMEN_FRAGMENT_SHADER,
        uniforms: {
            ...sharedUniforms,
            uIsBlade: { value: isBlade ? 1.0 : 0.0 },
        },
        transparent: true,
    });
    disposables.push(solidMaterial);
    group.add(new THREE.Mesh(solidGeo, solidMaterial));

    const wireGeo = new THREE.WireframeGeometry(solidGeo);
    disposables.push(wireGeo);

    const wireMaterial = new THREE.ShaderMaterial({
        vertexShader: WIREFRAME_VERTEX_SHADER,
        fragmentShader: WIREFRAME_FRAGMENT_SHADER,
        uniforms: sharedUniforms,
        transparent: true,
        depthWrite: false,
    });
    disposables.push(wireMaterial);
    group.add(new THREE.LineSegments(wireGeo, wireMaterial));

    const pointsGeo = sampleSurfacePoints(sourceMesh, isBlade ? 960 : 1440);
    disposables.push(pointsGeo);

    const pointsMaterial = new THREE.ShaderMaterial({
        vertexShader: PARTICLE_VERTEX_SHADER,
        fragmentShader: PARTICLE_FRAGMENT_SHADER,
        uniforms: {
            ...sharedUniforms,
            uOpacity: sharedUniforms.uParticleOpacity,
        },
        transparent: true,
        depthWrite: false,
    });
    disposables.push(pointsMaterial);
    group.add(new THREE.Points(pointsGeo, pointsMaterial));

    return { group, disposables };
}

export function buildCalibrationRig() {
    const group = new THREE.Group();
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.LineBasicMaterial[] = [];

    const addLineRing = (
        positions: number[],
        color: number,
        opacity: number,
        loop = false
    ) => {
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(positions, 3)
        );
        const material = new THREE.LineBasicMaterial({
            color,
            transparent: true,
            opacity,
        });
        group.add(
            loop
                ? new THREE.LineLoop(geometry, material)
                : new THREE.LineSegments(geometry, material)
        );
        geometries.push(geometry);
        materials.push(material);
    };

    const ringPositions: number[] = [];
    for (let i = 0; i < 96; i += 1) {
        const t = (i / 96) * Math.PI * 2;
        ringPositions.push(Math.cos(t) * 2.15, Math.sin(t) * 2.15, 0);
    }
    addLineRing(ringPositions, 0x0e2f73, 0.72, true);

    const tickPositions: number[] = [];
    for (let i = 0; i < 36; i += 1) {
        const t = (i / 36) * Math.PI * 2;
        const inner = i % 9 === 0 ? 1.96 : 2.06;
        tickPositions.push(
            Math.cos(t) * inner,
            Math.sin(t) * inner,
            0,
            Math.cos(t) * 2.14,
            Math.sin(t) * 2.14,
            0
        );
    }
    addLineRing(tickPositions, 0x2c478f, 0.6);

    const cardinalPositions: number[] = [];
    for (let i = 0; i < 4; i += 1) {
        const t = (i * Math.PI) / 2;
        cardinalPositions.push(
            Math.cos(t) * 2.2,
            Math.sin(t) * 2.2,
            0,
            Math.cos(t) * 2.32,
            Math.sin(t) * 2.32,
            0
        );
    }
    addLineRing(cardinalPositions, 0x7287fd, 0.85);

    group.rotation.set(Math.PI * 0.24, -Math.PI * 0.06, 0);
    return { group, geometries, materials };
}

export function projectHeaderOrigin(
    element: HTMLElement | null,
    viewportW: number,
    viewportH: number
): { x: number; y: number; scale: number } {
    const halfH = Math.tan((CAMERA_FOV * Math.PI) / 360) * CAMERA_Z;
    const halfW = halfH * (viewportW / viewportH);

    if (!element || viewportW <= 0 || viewportH <= 0) {
        return { x: -halfW * 0.72, y: halfH * 0.82, scale: 0.06 };
    }
    const rect = element.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = Math.max(rect.top + rect.height / 2, 26);
    const ndcX = (cx / viewportW) * 2 - 1;
    const ndcY = -((cy / viewportH) * 2 - 1);
    const worldHeight = Math.max(rect.height, 22) * ((halfH * 2) / viewportH);

    return {
        x: ndcX * halfW,
        y: ndcY * halfH,
        scale: clamp(worldHeight / 2.65, 0.045, 0.11),
    };
}

export type FrameTargets = {
    sharedUniforms: SharedUniforms;
    haloOpacityUniform: { value: number };
    specimenGroup: THREE.Group;
    emblemAnchor: THREE.Group;
    bladeGroup: THREE.Group | null;
    chevronGroup: THREE.Group | null;
    calibration: { group: THREE.Group; materials: THREE.LineBasicMaterial[] };
};

function updateUniformsAndOpacities(
    targets: FrameTargets,
    emerge: number,
    routeState: RouteStageState,
    scrollState: ScrollStageState
): number {
    const nb = scrollState.blend;
    const { sharedUniforms, haloOpacityUniform, calibration } = targets;
    const solidFade = smoothstep(0.06, 0.34, emerge);
    const wireFade = smoothstep(0.0, 0.14, emerge);
    const particleFade = smoothstep(0.01, 0.18, emerge);
    const opacityScale = routeState.opacityScale * solidFade;

    const birthScatter = Math.sin(emerge * Math.PI) * 0.52 * (1 - nb * 0.55);
    const wireMorphPeak = Math.sin(clamp(emerge / 0.55, 0, 1) * Math.PI) * 0.72;

    sharedUniforms.uTopology.value = lerp(1, scrollState.topology, nb);
    sharedUniforms.uHarmonic.value = lerp(0, scrollState.harmonic, nb);
    sharedUniforms.uVector.value = lerp(0, scrollState.vector, nb);
    sharedUniforms.uFrequency.value = lerp(3.4, scrollState.frequency, nb);
    sharedUniforms.uAmplitude.value = lerp(0.032, scrollState.amplitude, nb);
    sharedUniforms.uAccentMix.value = routeState.accentMix;
    sharedUniforms.uScatter.value = Math.max(
        birthScatter,
        lerp(0, scrollState.scatter, nb)
    );

    const baseSolid = lerp(0.88, scrollState.solidOpacity, nb);
    const baseWire = lerp(0.24, scrollState.wireframeOpacity, nb);
    const baseParticles = lerp(0.58, scrollState.particleOpacity, nb);

    sharedUniforms.uOpacity.value = clamp(baseSolid * opacityScale, 0, 1);
    sharedUniforms.uWireframeOpacity.value = clamp(
        Math.max(baseWire, wireMorphPeak) * routeState.opacityScale * wireFade,
        0,
        1
    );
    sharedUniforms.uParticleOpacity.value = clamp(
        baseParticles * routeState.opacityScale * particleFade,
        0,
        1
    );
    haloOpacityUniform.value = opacityScale * 0.85;

    const rigAlpha = smoothstep(0.28, 0.88, emerge) * opacityScale;
    calibration.group.scale.setScalar(
        lerp(0.25, 1, smoothstep(0.15, 0.95, emerge))
    );
    calibration.materials.forEach((mat, index) => {
        const baseAlpha = index === 0 ? 0.72 : index === 1 ? 0.6 : 0.85;
        mat.opacity = baseAlpha * rigAlpha * (1 - nb * 0.4);
    });
    return nb;
}

export function applyStageFrame(
    targets: FrameTargets,
    elapsed: number,
    emerge: number,
    routeState: RouteStageState,
    scrollState: ScrollStageState,
    currentRotation: { x: number; y: number },
    headerOrigin: { x: number; y: number; scale: number },
    prefersReduced: boolean
): void {
    const nb = updateUniformsAndOpacities(
        targets,
        emerge,
        routeState,
        scrollState
    );
    const {
        sharedUniforms,
        specimenGroup,
        emblemAnchor,
        bladeGroup,
        chevronGroup,
        calibration,
    } = targets;
    const scatter = sharedUniforms.uScatter.value;
    const harmMode = sharedUniforms.uHarmonic.value;
    const vecMode = sharedUniforms.uVector.value;
    const motionFactor = prefersReduced ? 0 : 1;

    if (bladeGroup) {
        bladeGroup.position.z =
            motionFactor * Math.sin(elapsed * 1.15) * 0.04 * emerge +
            harmMode * Math.sin(elapsed * 1.55) * 0.1 +
            scatter * 0.52;
        bladeGroup.rotation.z =
            vecMode * 0.14 +
            motionFactor * Math.sin(elapsed * 0.65) * 0.025 * emerge +
            scatter * 0.2;
    }
    if (chevronGroup) {
        chevronGroup.position.z = -scatter * 0.25;
        chevronGroup.rotation.z =
            -scatter * 0.1 +
            motionFactor * Math.sin(elapsed * 0.48) * 0.02 * emerge;
    }

    const moveEase = smoothstep(0.0, 1.0, emerge);
    const stageX = routeState.x + scrollState.posX * nb;
    const stageY = routeState.y + scrollState.posY * nb;
    const stageZ = routeState.z + scrollState.posZ * nb;
    const stageScale = Math.max(
        0.25,
        routeState.scale + scrollState.scaleOffset * nb
    );

    specimenGroup.position.set(
        lerp(headerOrigin.x, stageX, moveEase),
        lerp(headerOrigin.y, stageY, moveEase),
        lerp(0, stageZ, moveEase)
    );
    specimenGroup.scale.setScalar(
        lerp(headerOrigin.scale, stageScale, moveEase)
    );

    const swayY = motionFactor * Math.sin(elapsed * 0.45) * 0.22 * moveEase;
    const swayX = motionFactor * Math.cos(elapsed * 0.35) * 0.07 * moveEase;
    emblemAnchor.rotation.set(
        (currentRotation.x + swayX) * moveEase,
        (currentRotation.y + swayY + scrollState.rotOffsetY * nb) * moveEase,
        0
    );
    calibration.group.rotation.z = -(currentRotation.y + swayY) * 0.25;
}
