'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { gsap } from '@/shared/lib/gsap';
import {
    applyStageFrame,
    buildCalibrationRig,
    buildEmblemPart,
    CAMERA_FOV,
    CAMERA_Z,
    clamp,
    createAmbientUniforms,
    createSharedUniforms,
    GLTF_ASSET_URL,
    projectHeaderOrigin,
} from './geometry';
import {
    AMBIENT_FIELD_FRAGMENT_SHADER,
    AMBIENT_FIELD_VERTEX_SHADER,
} from './shaders/ambient-field';
import { HALO_FRAGMENT_SHADER, HALO_VERTEX_SHADER } from './shaders/specimen';
import {
    getSlotElement,
    publishLogoEmerge,
    registerStageHandles,
    unregisterStageHandles,
} from './stage-store';
import {
    getRoutePreset,
    type RouteStageState,
    type ScrollStageState,
} from './types';

type StageCanvasThreeProps = {
    initialPath: string;
};

export function StageCanvasThree({ initialPath }: StageCanvasThreeProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const prefersReduced = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;
        let renderer: THREE.WebGLRenderer;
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
        const camera = new THREE.PerspectiveCamera(
            CAMERA_FOV,
            viewportW / viewportH,
            0.1,
            100
        );
        camera.position.set(0, 0, CAMERA_Z);

        const ambientGeometry = new THREE.PlaneGeometry(26, 15, 80, 52);
        const ambientUniforms = createAmbientUniforms();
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

        const initialPreset = getRoutePreset(initialPath);
        const initCoords =
            window.innerWidth >= 1024
                ? initialPreset.desktop
                : initialPreset.mobile;
        const sharedUniforms = createSharedUniforms(
            pixelRatio,
            initialPreset.accentMix
        );

        const specimenGroup = new THREE.Group();
        const emblemAnchor = new THREE.Group();
        specimenGroup.add(emblemAnchor);
        scene.add(specimenGroup);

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

        let bladeGroup: THREE.Group | null = null;
        let chevronGroup: THREE.Group | null = null;
        const loadedDisposables: Array<{ dispose: () => void }> = [];
        let isDisposed = false;

        const routeState: RouteStageState = {
            emerge: 0,
            x: initCoords.x,
            y: initCoords.y,
            z: initCoords.z,
            scale: initCoords.scale,
            opacityScale: initialPreset.opacityScale,
            accentMix: initialPreset.accentMix,
        };
        const scrollState: ScrollStageState = {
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

        const renderFrame = (elapsed: number) => {
            const emerge = clamp(routeState.emerge, 0, 1);
            publishLogoEmerge(emerge);
            const origin = projectHeaderOrigin(
                getSlotElement('header-logo'),
                viewportW,
                viewportH
            );
            applyStageFrame(
                {
                    sharedUniforms,
                    haloOpacityUniform,
                    specimenGroup,
                    emblemAnchor,
                    bladeGroup,
                    chevronGroup,
                    calibration,
                },
                elapsed,
                emerge,
                routeState,
                scrollState,
                currentRotation,
                origin,
                prefersReduced
            );
            renderer.render(scene, camera);
        };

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
                if (isBlade) bladeGroup = part.group;
                else chevronGroup = part.group;
            });

            registerStageHandles({
                routeState,
                scrollState,
                ambientUniforms,
                targetRotation,
                renderStatic: () => renderFrame(sharedUniforms.uTime.value),
            });

            if (!initialPreset.isHome) {
                if (prefersReduced) routeState.emerge = 1;
                else
                    gsap.to(routeState, {
                        emerge: 1,
                        duration: 1.05,
                        ease: 'expo.out',
                    });
            }
            renderFrame(prefersReduced ? 0.8 : sharedUniforms.uTime.value);
        });

        const handlePointerMove = (e: PointerEvent) => {
            windowPointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
            windowPointerTarget.y = -((e.clientY / window.innerHeight) * 2 - 1);
            pointerTarget.set(
                windowPointerTarget.x * 0.65,
                windowPointerTarget.y * 0.65
            );
        };
        const handlePointerDown = (e: PointerEvent) => {
            if (prefersReduced) return;
            ambientUniforms.uPulseOrigin.value.set(
                (e.clientX / window.innerWidth) * 2 - 1,
                -((e.clientY / window.innerHeight) * 2 - 1)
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
            if (prefersReduced) renderFrame(0.8);
        };

        window.addEventListener('pointermove', handlePointerMove, {
            passive: true,
        });
        window.addEventListener('pointerdown', handlePointerDown, {
            passive: true,
        });
        const resizeObserver = new ResizeObserver(handleResize);
        resizeObserver.observe(container);

        let rafId = 0;
        const timer = new THREE.Timer();
        timer.connect(document);
        const tick = (timestamp?: number) => {
            if (isDisposed) return;
            timer.update(timestamp);
            const elapsed = timer.getElapsed();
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
            if (!document.hidden && !prefersReduced)
                rafId = window.requestAnimationFrame(tick);
        };
        const onVisibility = () => {
            if (!document.hidden && !prefersReduced && rafId === 0) {
                timer.update();
                rafId = window.requestAnimationFrame(tick);
            } else if (document.hidden && rafId !== 0) {
                window.cancelAnimationFrame(rafId);
                rafId = 0;
            }
        };
        document.addEventListener('visibilitychange', onVisibility);

        if (prefersReduced) {
            sharedUniforms.uTime.value = 0.8;
            ambientUniforms.uTime.value = 1.2;
            renderFrame(0.8);
        } else {
            rafId = window.requestAnimationFrame(tick);
        }

        return () => {
            isDisposed = true;
            unregisterStageHandles();
            if (rafId !== 0) window.cancelAnimationFrame(rafId);
            timer.dispose();
            gsap.killTweensOf([
                ambientUniforms.uPulse,
                routeState,
                scrollState,
                targetRotation,
            ]);
            resizeObserver.disconnect();
            document.removeEventListener('visibilitychange', onVisibility);
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('pointerdown', handlePointerDown);
            ambientGeometry.dispose();
            ambientMaterial.dispose();
            haloGeometry.dispose();
            haloMaterial.dispose();
            loadedDisposables.forEach((d) => d.dispose());
            calibration.geometries.forEach((g) => g.dispose());
            calibration.materials.forEach((m) => m.dispose());
            renderer.dispose();
            if (renderer.domElement.parentNode === container)
                container.removeChild(renderer.domElement);
        };
    }, [initialPath]);

    return <div ref={containerRef} className="relative h-full w-full" />;
}
