import { ref } from 'vue';
import { gsap } from '../plugins/gsap';

const isStageReady = ref(false);
const isLogoAwake = ref(false);
const logoEmerge = ref(0);

const slots = new Map();
let stageHandles = null;
let orbitDeltaHandler = null;
let hoverPointerHandler = null;
let readyCallbacks = [];

export const ROUTE_STAGE_PRESETS = {
    '/': {
        isHome: true,
        desktop: { x: 1.65, y: 0.08, z: -0.9, scale: 0.76, rotX: 0.14, rotY: -0.34 },
        mobile: { x: 0.0, y: 0.35, z: -1.45, scale: 0.5, rotX: 0.12, rotY: -0.24 },
        opacityScale: 1,
        accentMix: 0.3,
    },
    '/projects': {
        isHome: false,
        desktop: { x: 2.35, y: 0.3, z: -1.35, scale: 0.66, rotX: -0.08, rotY: -0.52 },
        mobile: { x: 0.0, y: 0.85, z: -1.8, scale: 0.48, rotX: -0.08, rotY: -0.32 },
        opacityScale: 0.64,
        accentMix: 0.35,
    },
    '/about': {
        isHome: false,
        desktop: { x: 2.35, y: 0.22, z: -1.35, scale: 0.66, rotX: 0.14, rotY: -0.46 },
        mobile: { x: 0.0, y: 0.85, z: -1.8, scale: 0.48, rotX: 0.12, rotY: -0.28 },
        opacityScale: 0.62,
        accentMix: 0.32,
    },
    '/articles': {
        isHome: false,
        desktop: { x: 2.2, y: 0.25, z: -1.45, scale: 0.64, rotX: 0.1, rotY: -0.45 },
        mobile: { x: 0.0, y: 0.85, z: -1.8, scale: 0.46, rotX: 0.1, rotY: -0.26 },
        opacityScale: 0.6,
        accentMix: 0.35,
    },
    '/contact': {
        isHome: false,
        desktop: { x: -2.2, y: 0.2, z: -1.3, scale: 0.68, rotX: 0.12, rotY: 0.38 },
        mobile: { x: 0.0, y: 0.8, z: -1.8, scale: 0.48, rotX: 0.1, rotY: 0.22 },
        opacityScale: 0.66,
        accentMix: 0.4,
    },
    '/resume': {
        isHome: false,
        desktop: { x: 0.0, y: 0.0, z: -2.4, scale: 0.5, rotX: 0.08, rotY: -0.2 },
        mobile: { x: 0.0, y: 0.0, z: -2.6, scale: 0.42, rotX: 0.08, rotY: -0.2 },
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

export function registerSlot(name, element) {
    if (element) {
        slots.set(name, element);
    } else {
        slots.delete(name);
    }
}

export function getSlotElement(name) {
    return slots.get(name) ?? null;
}

export function bindOrbitHandlers(onDragDelta, onHoverPointer) {
    orbitDeltaHandler = onDragDelta;
    hoverPointerHandler = onHoverPointer;
}

export function applyOrbitDelta(dx, dy) {
    orbitDeltaHandler?.(dx, dy);
}

export function applyHoverPointer(nx, ny) {
    hoverPointerHandler?.(nx, ny);
}

export function registerStageHandles(handles) {
    stageHandles = handles;
    isStageReady.value = true;
    const queue = readyCallbacks;
    readyCallbacks = [];
    queue.forEach((cb) => cb(handles));
}

export function unregisterStageHandles() {
    stageHandles = null;
    isStageReady.value = false;
    isLogoAwake.value = false;
    logoEmerge.value = 0;
}

export function whenStageReady(cb) {
    if (stageHandles) {
        cb(stageHandles);
        return () => {};
    }
    readyCallbacks.push(cb);
    return () => {
        readyCallbacks = readyCallbacks.filter((item) => item !== cb);
    };
}

export function getRoutePreset(path) {
    return ROUTE_STAGE_PRESETS[path] || ROUTE_STAGE_PRESETS['/projects'];
}

export function triggerFieldPulse(nx = 0.25, ny = -0.1) {
    if (!stageHandles) return;
    const { ambientUniforms } = stageHandles;
    const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !ambientUniforms) return;

    ambientUniforms.uPulseOrigin.value.set(nx, ny);
    gsap.killTweensOf(ambientUniforms.uPulse);
    ambientUniforms.uPulse.value = 1;
    gsap.to(ambientUniforms.uPulse, {
        value: 0,
        duration: 1.45,
        ease: 'power2.out',
    });
}

export function transitionStageToRoute(path) {
    if (!stageHandles) return;
    const { routeState, scrollState, ambientUniforms, targetRotation, renderStatic } = stageHandles;
    const preset = getRoutePreset(path);
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
    const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const coords = isDesktop ? preset.desktop : preset.mobile;
    gsap.killTweensOf([routeState, scrollState, targetRotation]);

    if (reduced) {
        routeState.x = coords.x;
        routeState.y = coords.y;
        routeState.z = coords.z;
        routeState.scale = coords.scale;
        routeState.opacityScale = preset.opacityScale;
        routeState.accentMix = preset.accentMix;
        routeState.emerge = preset.isHome ? 0 : 1;
        scrollState.blend = 0;
        if (ambientUniforms?.uScroll) ambientUniforms.uScroll.value = 0;
        targetRotation.x = coords.rotX;
        targetRotation.y = coords.rotY;
        isLogoAwake.value = !preset.isHome;
        renderStatic?.();
        return;
    }

    if (preset.isHome) {
        isLogoAwake.value = false;
        gsap.to(scrollState, { blend: 0, scatter: 0, duration: 0.55, ease: 'power3.out' });
        gsap.to(routeState, {
            emerge: 0,
            x: coords.x,
            y: coords.y,
            z: coords.z,
            scale: coords.scale,
            opacityScale: preset.opacityScale,
            accentMix: preset.accentMix,
            duration: 0.42,
            ease: 'power3.out',
        });
    } else {
        // Awaken straight out from the header logo if coming from Hero or direct load
        if (routeState.emerge < 0.25) {
            routeState.emerge = 0;
            scrollState.scatter = 0.48;
            gsap.to(scrollState, { scatter: 0, duration: 1.0, ease: 'power3.out' });
        }
        isLogoAwake.value = true;
        gsap.to(scrollState, { blend: 0, duration: 0.65, ease: 'power3.out' });
        gsap.to(routeState, {
            emerge: 1,
            x: coords.x,
            y: coords.y,
            z: coords.z,
            scale: coords.scale,
            opacityScale: preset.opacityScale,
            accentMix: preset.accentMix,
            duration: 0.95,
            ease: 'expo.out',
        });
        triggerFieldPulse(0.0, 0.25);
    }

    if (ambientUniforms?.uScroll) {
        gsap.to(ambientUniforms.uScroll, {
            value: 0,
            duration: 0.65,
            ease: 'power3.out',
        });
    }

    gsap.to(targetRotation, {
        x: coords.rotX,
        y: coords.rotY,
        duration: 0.95,
        ease: 'power3.out',
    });
}

export function useThreeStage() {
    return {
        isStageReady,
        isLogoAwake,
        logoEmerge,
        registerSlot,
        getSlotElement,
        bindOrbitHandlers,
        applyOrbitDelta,
        applyHoverPointer,
        whenStageReady,
        transitionStageToRoute,
        triggerFieldPulse,
        getRoutePreset,
    };
}
