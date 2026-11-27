import type * as THREE from 'three';

export type StageCoords = {
    x: number;
    y: number;
    z: number;
    scale: number;
    rotX: number;
    rotY: number;
};

export type RouteStagePreset = {
    isHome: boolean;
    desktop: StageCoords;
    mobile: StageCoords;
    opacityScale: number;
    accentMix: number;
};

export type RouteStageState = {
    emerge: number;
    x: number;
    y: number;
    z: number;
    scale: number;
    opacityScale: number;
    accentMix: number;
};

export type ScrollStageState = {
    blend: number;
    posX: number;
    posY: number;
    posZ: number;
    scaleOffset: number;
    scatter: number;
    solidOpacity: number;
    wireframeOpacity: number;
    particleOpacity: number;
    topology: number;
    harmonic: number;
    vector: number;
    frequency: number;
    amplitude: number;
    rotOffsetY: number;
};

export type StageHandles = {
    routeState: RouteStageState;
    scrollState: ScrollStageState;
    ambientUniforms: {
        uTime: { value: number };
        uScroll: { value: number };
        uPulse: { value: number };
        uAccent: { value: number };
        uPointer: { value: THREE.Vector2 };
        uPulseOrigin: { value: THREE.Vector2 };
    };
    targetRotation: { x: number; y: number };
    renderStatic?: () => void;
};

export const ROUTE_STAGE_PRESETS: Record<string, RouteStagePreset> = {
    '/': {
        isHome: true,
        desktop: {
            x: 1.65,
            y: 0.08,
            z: -0.9,
            scale: 0.76,
            rotX: 0.14,
            rotY: -0.34,
        },
        mobile: {
            x: 0.0,
            y: 0.35,
            z: -1.45,
            scale: 0.5,
            rotX: 0.12,
            rotY: -0.24,
        },
        opacityScale: 1,
        accentMix: 0.3,
    },
    '/projects': {
        isHome: false,
        desktop: {
            x: 2.35,
            y: 0.3,
            z: -1.35,
            scale: 0.66,
            rotX: -0.08,
            rotY: -0.52,
        },
        mobile: {
            x: 0.0,
            y: 0.85,
            z: -1.8,
            scale: 0.48,
            rotX: -0.08,
            rotY: -0.32,
        },
        opacityScale: 0.64,
        accentMix: 0.35,
    },
    '/about': {
        isHome: false,
        desktop: {
            x: 2.35,
            y: 0.22,
            z: -1.35,
            scale: 0.66,
            rotX: 0.14,
            rotY: -0.46,
        },
        mobile: {
            x: 0.0,
            y: 0.85,
            z: -1.8,
            scale: 0.48,
            rotX: 0.12,
            rotY: -0.28,
        },
        opacityScale: 0.62,
        accentMix: 0.32,
    },
    '/articles': {
        isHome: false,
        desktop: {
            x: 2.2,
            y: 0.25,
            z: -1.45,
            scale: 0.64,
            rotX: 0.1,
            rotY: -0.45,
        },
        mobile: {
            x: 0.0,
            y: 0.85,
            z: -1.8,
            scale: 0.46,
            rotX: 0.1,
            rotY: -0.26,
        },
        opacityScale: 0.6,
        accentMix: 0.35,
    },
    '/contact': {
        isHome: false,
        desktop: {
            x: -2.2,
            y: 0.2,
            z: -1.3,
            scale: 0.68,
            rotX: 0.12,
            rotY: 0.38,
        },
        mobile: { x: 0.0, y: 0.8, z: -1.8, scale: 0.48, rotX: 0.1, rotY: 0.22 },
        opacityScale: 0.66,
        accentMix: 0.4,
    },
    '/resume': {
        isHome: false,
        desktop: {
            x: 0.0,
            y: 0.0,
            z: -2.4,
            scale: 0.5,
            rotX: 0.08,
            rotY: -0.2,
        },
        mobile: {
            x: 0.0,
            y: 0.0,
            z: -2.6,
            scale: 0.42,
            rotX: 0.08,
            rotY: -0.2,
        },
        opacityScale: 0.24,
        accentMix: 0.15,
    },
    '/bio': {
        isHome: false,
        desktop: { x: 0.0, y: 0.0, z: -2.4, scale: 0.5, rotX: 0.08, rotY: 0.2 },
        mobile: { x: 0.0, y: 0.0, z: -2.6, scale: 0.42, rotX: 0.08, rotY: 0.2 },
        opacityScale: 0.24,
        accentMix: 0.15,
    },
};

export function getRoutePreset(path: string): RouteStagePreset {
    const normalized =
        path !== '/' && path.endsWith('/') ? path.slice(0, -1) : path;
    return ROUTE_STAGE_PRESETS[normalized] ?? ROUTE_STAGE_PRESETS['/projects']!;
}
