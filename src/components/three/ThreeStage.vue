<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js';
import { gsap } from '../../plugins/gsap';
import {
    AMBIENT_FIELD_FRAGMENT_SHADER,
    AMBIENT_FIELD_VERTEX_SHADER,
} from './shaders/ambientFieldShader';
import {
    PARTICLE_FRAGMENT_SHADER,
    PARTICLE_VERTEX_SHADER,
} from './shaders/particleShader';
import {
    HALO_FRAGMENT_SHADER,
    HALO_VERTEX_SHADER,
    SPECIMEN_FRAGMENT_SHADER,
    SPECIMEN_VERTEX_SHADER,
    WIREFRAME_FRAGMENT_SHADER,
    WIREFRAME_VERTEX_SHADER,
} from './shaders/specimenShader';
import {
    registerStageHandles,
    unregisterStageHandles,
    getSlotElement,
    bindOrbitHandlers,
    getRoutePreset,
    useThreeStage,
} from '../../composables/useThreeStage';

const containerRef = ref(null);
const route = useRoute();
const { isLogoAwake, logoEmerge } = useThreeStage();

const GLTF_ASSET_URL = '/models/sn-logo.glb';
const CAMERA_FOV = 38;
const CAMERA_Z = 8.4;

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (edge0, edge1, x) => {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
};

function sampleSurfacePoints(mesh, count) {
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

function buildEmblemPart(sourceMesh, isBlade, sharedUniforms) {
    const group = new THREE.Group();
    const disposables = [];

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
        uniforms: {
            uTime: sharedUniforms.uTime,
            uTopology: sharedUniforms.uTopology,
            uHarmonic: sharedUniforms.uHarmonic,
            uVector: sharedUniforms.uVector,
            uResonance: sharedUniforms.uResonance,
            uFrequency: sharedUniforms.uFrequency,
            uAmplitude: sharedUniforms.uAmplitude,
            uPointer: sharedUniforms.uPointer,
            uScatter: sharedUniforms.uScatter,
            uAccentMix: sharedUniforms.uAccentMix,
            uWireframeOpacity: sharedUniforms.uWireframeOpacity,
        },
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
            uTime: sharedUniforms.uTime,
            uTopology: sharedUniforms.uTopology,
            uHarmonic: sharedUniforms.uHarmonic,
            uVector: sharedUniforms.uVector,
            uResonance: sharedUniforms.uResonance,
            uFrequency: sharedUniforms.uFrequency,
            uAmplitude: sharedUniforms.uAmplitude,
            uScatter: sharedUniforms.uScatter,
            uPixelRatio: sharedUniforms.uPixelRatio,
            uPointer: sharedUniforms.uPointer,
            uOpacity: sharedUniforms.uParticleOpacity,
            uAccentMix: sharedUniforms.uAccentMix,
        },
        transparent: true,
        depthWrite: false,
    });
    disposables.push(pointsMaterial);
    group.add(new THREE.Points(pointsGeo, pointsMaterial));

    return { group, disposables };
}

function buildCalibrationRig() {
    const group = new THREE.Group();
    const geometries = [];
    const materials = [];

    const ringSegments = 96;
    const ringPositions = [];
    for (let i = 0; i < ringSegments; i += 1) {
        const theta = (i / ringSegments) * Math.PI * 2;
        ringPositions.push(Math.cos(theta) * 2.15, Math.sin(theta) * 2.15, 0);
    }
    const ringGeometry = new THREE.BufferGeometry();
    ringGeometry.setAttribute('position', new THREE.Float32BufferAttribute(ringPositions, 3));
    const ringMaterial = new THREE.LineBasicMaterial({
        color: 0x0e2f73,
        transparent: true,
        opacity: 0.72,
    });
    group.add(new THREE.LineLoop(ringGeometry, ringMaterial));
    geometries.push(ringGeometry);
    materials.push(ringMaterial);

    const tickCount = 36;
    const tickPositions = [];
    for (let i = 0; i < tickCount; i += 1) {
        const theta = (i / tickCount) * Math.PI * 2;
        const inner = i % 9 === 0 ? 1.96 : 2.06;
        const outer = 2.14;
        tickPositions.push(
            Math.cos(theta) * inner,
            Math.sin(theta) * inner,
            0,
            Math.cos(theta) * outer,
            Math.sin(theta) * outer,
            0
        );
    }
    const tickGeometry = new THREE.BufferGeometry();
    tickGeometry.setAttribute('position', new THREE.Float32BufferAttribute(tickPositions, 3));
    const tickMaterial = new THREE.LineBasicMaterial({
        color: 0x2c478f,
        transparent: true,
        opacity: 0.6,
    });
    group.add(new THREE.LineSegments(tickGeometry, tickMaterial));
    geometries.push(tickGeometry);
    materials.push(tickMaterial);

    const cardinalPositions = [];
    for (let i = 0; i < 4; i += 1) {
        const theta = (i * Math.PI) / 2;
        cardinalPositions.push(
            Math.cos(theta) * 2.2,
            Math.sin(theta) * 2.2,
            0,
            Math.cos(theta) * 2.32,
            Math.sin(theta) * 2.32,
            0
        );
    }
    const cardinalGeometry = new THREE.BufferGeometry();
    cardinalGeometry.setAttribute('position', new THREE.Float32BufferAttribute(cardinalPositions, 3));
    const cardinalMaterial = new THREE.LineBasicMaterial({
        color: 0x7287fd,
        transparent: true,
        opacity: 0.85,
    });
    group.add(new THREE.LineSegments(cardinalGeometry, cardinalMaterial));
    geometries.push(cardinalGeometry);
    materials.push(cardinalMaterial);

    group.rotation.x = Math.PI * 0.24;
    group.rotation.y = -Math.PI * 0.06;

    return { group, geometries, materials };
}

function projectHeaderOrigin(element, viewportW, viewportH) {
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

let cleanupScene = null;

onMounted(() => {
    const container = containerRef.value;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance',
        });
    } catch {
        return;
    }

    let viewportW = container.clientWidth || window.innerWidth;
    let viewportH = container.clientHeight || window.innerHeight;
    let pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(viewportW, viewportH);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = 'block h-full w-full';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(CAMERA_FOV, viewportW / viewportH, 0.1, 100);
    camera.position.set(0, 0, CAMERA_Z);

    const ambientGeometry = new THREE.PlaneGeometry(26, 15, 80, 52);
    const ambientUniforms = {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uPulse: { value: 0 },
        uAccent: { value: 0.35 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uPulseOrigin: { value: new THREE.Vector2(0, 0) },
    };
    const ambientMaterial = new THREE.ShaderMaterial({
        vertexShader: AMBIENT_FIELD_VERTEX_SHADER,
        fragmentShader: AMBIENT_FIELD_FRAGMENT_SHADER,
        uniforms: ambientUniforms,
        transparent: true,
        depthWrite: false,
    });
    const ambientMesh = new THREE.Mesh(ambientGeometry, ambientMaterial);
    ambientMesh.position.set(0, -1.65, -2.8);
    ambientMesh.rotation.x = -Math.PI * 0.34;
    scene.add(ambientMesh);

    const specimenGroup = new THREE.Group();
    scene.add(specimenGroup);

    const sharedUniforms = {
        uTime: { value: 0 },
        uTopology: { value: 1 },
        uHarmonic: { value: 0 },
        uVector: { value: 0 },
        uResonance: { value: 0.42 },
        uFrequency: { value: 3.4 },
        uAmplitude: { value: 0.032 },
        uAccentMix: { value: 0.3 },
        uScatter: { value: 0 },
        uOpacity: { value: 0 },
        uWireframeMix: { value: 0 },
        uWireframeOpacity: { value: 0 },
        uParticleOpacity: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uPointer: { value: new THREE.Vector2(0, 0) },
    };

    const emblemAnchor = new THREE.Group();
    specimenGroup.add(emblemAnchor);

    const haloOpacityUniform = { value: 0 };
    const haloGeometry = new THREE.PlaneGeometry(5.6, 5.6);
    const haloMaterial = new THREE.ShaderMaterial({
        vertexShader: HALO_VERTEX_SHADER,
        fragmentShader: HALO_FRAGMENT_SHADER,
        uniforms: {
            uOpacity: haloOpacityUniform,
            uAccentMix: sharedUniforms.uAccentMix,
            uTime: sharedUniforms.uTime,
        },
        transparent: true,
        depthWrite: false,
    });
    const haloMesh = new THREE.Mesh(haloGeometry, haloMaterial);
    haloMesh.position.set(0, 0, -0.85);
    specimenGroup.add(haloMesh);

    const calibration = buildCalibrationRig();
    specimenGroup.add(calibration.group);

    let chevronGroup = null;
    let bladeGroup = null;
    const loadedDisposables = [];
    let isDisposed = false;

    const initialPreset = getRoutePreset(route.path);
    const isDesktopInit = window.innerWidth >= 1024;
    const initCoords = isDesktopInit ? initialPreset.desktop : initialPreset.mobile;

    // On Home ("/"), emerge starts at 0 (docked invisible inside the header emblem)
    // On subpages, emerge animates 0 -> 1 out of the header on mount
    const routeState = {
        emerge: 0,
        x: initCoords.x,
        y: initCoords.y,
        z: initCoords.z,
        scale: initCoords.scale,
        opacityScale: initialPreset.opacityScale,
        accentMix: initialPreset.accentMix,
    };

    const scrollState = {
        blend: 0,
        posX: 0,
        posY: 0,
        posZ: 0,
        scaleOffset: 0,
        scatter: 0,
        solidOpacity: 1,
        wireframeOpacity: 0.22,
        particleOpacity: 0.56,
        topology: 1,
        harmonic: 0,
        vector: 0,
        frequency: 3.4,
        amplitude: 0.032,
        rotOffsetY: 0,
    };

    const targetRotation = { x: initCoords.rotX, y: initCoords.rotY };
    const currentRotation = { ...targetRotation };
    const pointerTarget = new THREE.Vector2(0, 0);
    const windowPointerTarget = new THREE.Vector2(0, 0);
    const windowPointerCurrent = new THREE.Vector2(0, 0);
    const specimenPointerCurrent = new THREE.Vector2(0, 0);

    const renderFrame = (elapsed) => {
        const emerge = clamp(routeState.emerge, 0, 1);
        const nb = scrollState.blend;
        const solidFade = smoothstep(0.06, 0.34, emerge);
        const wireFade = smoothstep(0.0, 0.14, emerge);
        const particleFade = smoothstep(0.01, 0.18, emerge);
        const opacityScale = routeState.opacityScale * solidFade;

        if (Math.abs(logoEmerge.value - emerge) > 0.002 || (emerge === 0 && logoEmerge.value !== 0) || (emerge === 1 && logoEmerge.value !== 1)) {
            logoEmerge.value = emerge;
        }

        const awakeNow = emerge > 0.04;
        if (isLogoAwake.value !== awakeNow) {
            isLogoAwake.value = awakeNow;
        }

        // Birth scatter blooms out as flat header mark morphs into structured 3D sculpture
        const birthScatter = Math.sin(clamp(emerge, 0, 1) * Math.PI) * 0.52 * (1 - nb * 0.55);
        const wireMorphPeak = Math.sin(clamp(emerge / 0.55, 0, 1) * Math.PI) * 0.72;

        sharedUniforms.uTopology.value = lerp(1, scrollState.topology, nb);
        sharedUniforms.uHarmonic.value = lerp(0, scrollState.harmonic, nb);
        sharedUniforms.uVector.value = lerp(0, scrollState.vector, nb);
        sharedUniforms.uFrequency.value = lerp(3.4, scrollState.frequency, nb);
        sharedUniforms.uAmplitude.value = lerp(0.032, scrollState.amplitude, nb);
        sharedUniforms.uAccentMix.value = routeState.accentMix;
        sharedUniforms.uScatter.value = Math.max(birthScatter, lerp(0, scrollState.scatter, nb));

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
        calibration.group.scale.setScalar(lerp(0.25, 1, smoothstep(0.15, 0.95, emerge)));
        calibration.materials.forEach((mat, index) => {
            const baseAlpha = index === 0 ? 0.72 : index === 1 ? 0.6 : 0.85;
            mat.opacity = baseAlpha * rigAlpha * (1 - nb * 0.4);
        });

        const scatter = sharedUniforms.uScatter.value;
        const harmMode = sharedUniforms.uHarmonic.value;
        const vecMode = sharedUniforms.uVector.value;

        if (bladeGroup) {
            bladeGroup.position.z =
                (prefersReducedMotion ? 0 : Math.sin(elapsed * 1.15) * 0.04 * emerge) +
                harmMode * Math.sin(elapsed * 1.55) * 0.1 +
                scatter * 0.52;
            bladeGroup.rotation.z =
                vecMode * 0.14 +
                (prefersReducedMotion ? 0 : Math.sin(elapsed * 0.65) * 0.025 * emerge) +
                scatter * 0.2;
        }
        if (chevronGroup) {
            chevronGroup.position.z = -scatter * 0.25;
            chevronGroup.rotation.z =
                -scatter * 0.1 +
                (prefersReducedMotion ? 0 : Math.sin(elapsed * 0.48) * 0.02 * emerge);
        }

        // Exact header emblem viewport coordinates -> 3D world launch trajectory
        const headerOrigin = projectHeaderOrigin(getSlotElement('header-logo'), viewportW, viewportH);
        const moveEase = smoothstep(0.0, 1.0, emerge);
        const stageX = routeState.x + scrollState.posX * nb;
        const stageY = routeState.y + scrollState.posY * nb;
        const stageZ = routeState.z + scrollState.posZ * nb;
        const stageScale = Math.max(0.25, routeState.scale + scrollState.scaleOffset * nb);

        specimenGroup.position.set(
            lerp(headerOrigin.x, stageX, moveEase),
            lerp(headerOrigin.y, stageY, moveEase),
            lerp(0, stageZ, moveEase)
        );
        specimenGroup.scale.setScalar(lerp(headerOrigin.scale, stageScale, moveEase));

        const swayY = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.45) * 0.22 * moveEase;
        const swayX = prefersReducedMotion ? 0 : Math.cos(elapsed * 0.35) * 0.07 * moveEase;

        // Unfold smoothly from flat 2D header orientation (0,0,0) -> 3D sculptural pose
        emblemAnchor.rotation.set(
            (currentRotation.x + swayX) * moveEase,
            (currentRotation.y + swayY + scrollState.rotOffsetY * nb) * moveEase,
            0
        );
        calibration.group.rotation.z = -(currentRotation.y + swayY) * 0.25;

        renderer.render(scene, camera);
    };

    const renderStatic = () => renderFrame(sharedUniforms.uTime.value);

    const loader = new GLTFLoader();
    loader.load(GLTF_ASSET_URL, (gltf) => {
        if (isDisposed) {
            gltf.scene.traverse((obj) => {
                if (obj instanceof THREE.Mesh) obj.geometry.dispose();
            });
            return;
        }

        gltf.scene.traverse((obj) => {
            if (!(obj instanceof THREE.Mesh)) return;
            const isBlade = obj.name === 'logo_blade';
            const part = buildEmblemPart(obj, isBlade, sharedUniforms);
            loadedDisposables.push(...part.disposables);
            emblemAnchor.add(part.group);
            if (isBlade) {
                bladeGroup = part.group;
            } else {
                chevronGroup = part.group;
            }
        });

        registerStageHandles({
            routeState,
            scrollState,
            ambientUniforms,
            targetRotation,
            renderStatic,
        });

        // If user landed directly on a subpage, awaken the logo smoothly out of the header
        if (!initialPreset.isHome) {
            if (prefersReducedMotion) {
                routeState.emerge = 1;
            } else {
                gsap.to(routeState, {
                    emerge: 1,
                    duration: 1.05,
                    ease: 'expo.out',
                });
            }
        }

        renderFrame(prefersReducedMotion ? 0.8 : sharedUniforms.uTime.value);
    });

    bindOrbitHandlers(
        (dx, dy) => {
            targetRotation.y += dx * 0.008;
            targetRotation.x = clamp(targetRotation.x + dy * 0.0065, -1.05, 1.05);
            if (prefersReducedMotion) {
                currentRotation.x = targetRotation.x;
                currentRotation.y = targetRotation.y;
                renderFrame(0.8);
            }
        },
        (nx, ny) => {
            pointerTarget.set(nx, ny);
        }
    );

    const handleWindowPointerMove = (event) => {
        windowPointerTarget.x = (event.clientX / window.innerWidth) * 2 - 1;
        windowPointerTarget.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };

    const handleWindowPointerDown = (event) => {
        if (prefersReducedMotion) return;
        ambientUniforms.uPulseOrigin.value.set(
            (event.clientX / window.innerWidth) * 2 - 1,
            -((event.clientY / window.innerHeight) * 2 - 1)
        );
        gsap.killTweensOf(ambientUniforms.uPulse);
        ambientUniforms.uPulse.value = 1;
        gsap.to(ambientUniforms.uPulse, {
            value: 0,
            duration: 1.4,
            ease: 'power2.out',
        });
    };

    const handleResize = () => {
        viewportW = container.clientWidth || window.innerWidth;
        viewportH = container.clientHeight || window.innerHeight;
        pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        sharedUniforms.uPixelRatio.value = pixelRatio;
        camera.aspect = viewportW / viewportH;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(pixelRatio);
        renderer.setSize(viewportW, viewportH);
        if (prefersReducedMotion) renderFrame(0.8);
    };

    window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
    window.addEventListener('pointerdown', handleWindowPointerDown, { passive: true });

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    let isVisible = !document.hidden;

    const tick = () => {
        if (isDisposed) return;
        const elapsed = clock.getElapsedTime();
        sharedUniforms.uTime.value = elapsed;
        ambientUniforms.uTime.value = elapsed;

        windowPointerCurrent.lerp(windowPointerTarget, 0.045);
        ambientUniforms.uPointer.value.copy(windowPointerCurrent);

        specimenPointerCurrent.lerp(pointerTarget, 0.08);
        sharedUniforms.uPointer.value.copy(specimenPointerCurrent);

        ambientMesh.position.x = windowPointerCurrent.x * 0.18;
        ambientMesh.position.y = -1.65 + windowPointerCurrent.y * 0.1;

        currentRotation.x += (targetRotation.x - currentRotation.x) * 0.09;
        currentRotation.y += (targetRotation.y - currentRotation.y) * 0.09;

        renderFrame(elapsed);
        if (isVisible && !prefersReducedMotion) {
            rafId = window.requestAnimationFrame(tick);
        }
    };

    const onVisibilityChange = () => {
        isVisible = !document.hidden;
        if (isVisible && !prefersReducedMotion && rafId === 0) {
            clock.getDelta();
            rafId = window.requestAnimationFrame(tick);
        } else if (!isVisible && rafId !== 0) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
        }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (prefersReducedMotion) {
        sharedUniforms.uTime.value = 0.8;
        ambientUniforms.uTime.value = 1.2;
        renderFrame(0.8);
    } else {
        rafId = window.requestAnimationFrame(tick);
    }

    cleanupScene = () => {
        isDisposed = true;
        unregisterStageHandles();
        if (rafId !== 0) window.cancelAnimationFrame(rafId);
        bindOrbitHandlers(null, null);
        gsap.killTweensOf(ambientUniforms.uPulse);
        gsap.killTweensOf(routeState);
        gsap.killTweensOf(scrollState);
        gsap.killTweensOf(targetRotation);
        resizeObserver.disconnect();
        document.removeEventListener('visibilitychange', onVisibilityChange);
        window.removeEventListener('pointermove', handleWindowPointerMove);
        window.removeEventListener('pointerdown', handleWindowPointerDown);
        ambientGeometry.dispose();
        ambientMaterial.dispose();
        haloGeometry.dispose();
        haloMaterial.dispose();
        loadedDisposables.forEach((item) => item.dispose());
        calibration.geometries.forEach((geom) => geom.dispose());
        calibration.materials.forEach((mat) => mat.dispose());
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
        }
    };
});

onUnmounted(() => {
    cleanupScene?.();
    cleanupScene = null;
});
</script>

<template>
    <div
        class="pointer-events-none fixed inset-0 z-[5] overflow-hidden print:hidden"
        aria-hidden="true"
    >
        <div
            class="absolute inset-0"
            style="
                background: radial-gradient(
                    58% 44% at 72% 30%,
                    rgba(14, 47, 115, 0.16) 0%,
                    rgba(114, 135, 253, 0.05) 42%,
                    rgba(0, 0, 0, 0) 76%
                );
            "
        />
        <div ref="containerRef" class="relative h-full w-full" />
    </div>
</template>
