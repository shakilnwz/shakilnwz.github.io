import { gsap } from '@/shared/lib/gsap';
import { getRoutePreset, type StageHandles } from './types';

const slots = new Map<string, HTMLElement>();
let stageHandles: StageHandles | null = null;
let readyCallbacks: Array<(handles: StageHandles) => void> = [];

let emergeValue = 0;
let awakeValue = false;
const emergeListeners = new Set<(emerge: number, awake: boolean) => void>();

export function registerSlot(name: string, element: HTMLElement | null): void {
    if (element) {
        slots.set(name, element);
    } else {
        slots.delete(name);
    }
}

export function getSlotElement(name: string): HTMLElement | null {
    return slots.get(name) ?? null;
}

export function publishLogoEmerge(nextEmerge: number): void {
    const nextAwake = nextEmerge > 0.04;
    const changed =
        Math.abs(emergeValue - nextEmerge) > 0.002 ||
        (nextEmerge === 0 && emergeValue !== 0) ||
        (nextEmerge === 1 && emergeValue !== 1) ||
        awakeValue !== nextAwake;

    if (!changed) return;
    emergeValue = nextEmerge;
    awakeValue = nextAwake;
    emergeListeners.forEach((listener) => listener(emergeValue, awakeValue));
}

export function subscribeLogoEmerge(
    listener: (emerge: number, awake: boolean) => void
): () => void {
    emergeListeners.add(listener);
    listener(emergeValue, awakeValue);
    return () => {
        emergeListeners.delete(listener);
    };
}

export function registerStageHandles(handles: StageHandles): void {
    stageHandles = handles;
    const queue = readyCallbacks;
    readyCallbacks = [];
    queue.forEach((cb) => cb(handles));
}

export function unregisterStageHandles(): void {
    stageHandles = null;
    publishLogoEmerge(0);
}

export function whenStageReady(
    cb: (handles: StageHandles) => void
): () => void {
    if (stageHandles) {
        cb(stageHandles);
        return () => {};
    }
    readyCallbacks.push(cb);
    return () => {
        readyCallbacks = readyCallbacks.filter((item) => item !== cb);
    };
}

export function triggerFieldPulse(nx = 0.25, ny = -0.1): void {
    if (!stageHandles) return;
    const { ambientUniforms } = stageHandles;
    const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    ambientUniforms.uPulseOrigin.value.set(nx, ny);
    gsap.killTweensOf(ambientUniforms.uPulse);
    ambientUniforms.uPulse.value = 1;
    gsap.to(ambientUniforms.uPulse, {
        value: 0,
        duration: 1.45,
        ease: 'power2.out',
    });
}

export function transitionStageToRoute(path: string): void {
    if (!stageHandles) return;
    const {
        routeState,
        scrollState,
        ambientUniforms,
        targetRotation,
        renderStatic,
    } = stageHandles;
    const preset = getRoutePreset(path);
    const isDesktop =
        typeof window !== 'undefined' && window.innerWidth >= 1024;
    const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const coords = isDesktop ? preset.desktop : preset.mobile;
    gsap.killTweensOf([routeState, scrollState, targetRotation]);

    if (reduced) {
        Object.assign(routeState, {
            x: coords.x,
            y: coords.y,
            z: coords.z,
            scale: coords.scale,
            opacityScale: preset.opacityScale,
            accentMix: preset.accentMix,
            emerge: preset.isHome ? 0 : 1,
        });
        scrollState.blend = 0;
        ambientUniforms.uScroll.value = 0;
        targetRotation.x = coords.rotX;
        targetRotation.y = coords.rotY;
        publishLogoEmerge(routeState.emerge);
        renderStatic?.();
        return;
    }

    if (preset.isHome) {
        gsap.to(scrollState, {
            blend: 0,
            scatter: 0,
            duration: 0.45,
            ease: 'power3.out',
        });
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
        if (routeState.emerge < 0.25) {
            routeState.emerge = 0;
            scrollState.scatter = 0.48;
            gsap.to(scrollState, {
                scatter: 0,
                duration: 1.0,
                ease: 'power3.out',
            });
        }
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

    gsap.to(ambientUniforms.uScroll, {
        value: 0,
        duration: 0.65,
        ease: 'power3.out',
    });

    gsap.to(targetRotation, {
        x: coords.rotX,
        y: coords.rotY,
        duration: 0.95,
        ease: 'power3.out',
    });
}
