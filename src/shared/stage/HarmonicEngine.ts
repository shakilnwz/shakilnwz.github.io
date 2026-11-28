import {
    type IUniform,
    Mesh,
    PerspectiveCamera,
    PlaneGeometry,
    Scene,
    ShaderMaterial,
    Vector2,
    Vector3,
    WebGLRenderer,
} from 'three';
import {
    getPresetMeta,
    getSegmentCount,
    HARMONIC_COLORS,
    type HarmonicPresetId,
} from './harmonic.config';
import {
    HARMONIC_FRAGMENT_SHADER,
    HARMONIC_VERTEX_SHADER,
} from './harmonic.shaders';

type HarmonicUniforms = {
    uTime: IUniform<number>;
    uPreset: IUniform<number>;
    uFrequency: IUniform<number>;
    uContourDensity: IUniform<number>;
    uPointer: IUniform<Vector2>;
    uPulseOrigin: IUniform<Vector2>;
    uPulseStrength: IUniform<number>;
    uColorGraphite: IUniform<Vector3>;
    uColorSignal: IUniform<Vector3>;
    uColorDrafting: IUniform<Vector3>;
};

export class HarmonicEngine {
    private container: HTMLElement | null = null;
    private renderer: WebGLRenderer | null = null;
    private scene: Scene | null = null;
    private camera: PerspectiveCamera | null = null;
    private geometry: PlaneGeometry | null = null;
    private material: ShaderMaterial | null = null;
    private mesh: Mesh | null = null;
    private uniforms: HarmonicUniforms | null = null;

    private rafId: number | null = null;
    private lastTick = 0;
    private elapsed = 0;
    private paused = false;
    private hiddenByTab = false;
    private inViewport = true;
    private disposed = false;

    private targetPointer = new Vector2(0.32, -0.22);
    private currentPointer = new Vector2(0.32, -0.22);
    private pulseStrength = 0;
    private currentSegments = 96;

    private readonly handleVisibilityChange = () => {
        this.hiddenByTab = document.hidden;
        if (this.shouldAnimate()) {
            this.startLoop();
        } else {
            this.stopLoop();
        }
    };

    mount(container: HTMLElement, initialPreset: HarmonicPresetId): boolean {
        this.container = container;
        const width = Math.max(container.clientWidth, 300);
        const height = Math.max(container.clientHeight, 340);

        let renderer: WebGLRenderer;
        try {
            renderer = new WebGLRenderer({
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance',
            });
        } catch {
            return false;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height, false);
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        renderer.domElement.style.display = 'block';
        renderer.setClearColor(0x000000, 0);

        const scene = new Scene();
        const camera = new PerspectiveCamera(36, width / height, 0.1, 20);
        camera.position.set(0, -0.55, 3.35);
        camera.lookAt(0, 0, 0);

        const preset = getPresetMeta(initialPreset);
        this.currentSegments = getSegmentCount(width);
        const geometry = new PlaneGeometry(
            2.65,
            2.65,
            this.currentSegments,
            this.currentSegments
        );

        const uniforms: HarmonicUniforms = {
            uTime: { value: 0 },
            uPreset: { value: preset.uniformIndex },
            uFrequency: { value: preset.frequency },
            uContourDensity: { value: preset.contourDensity },
            uPointer: { value: this.currentPointer.clone() },
            uPulseOrigin: { value: new Vector2(0, 0) },
            uPulseStrength: { value: 0 },
            uColorGraphite: {
                value: new Vector3(...HARMONIC_COLORS.graphite),
            },
            uColorSignal: { value: new Vector3(...HARMONIC_COLORS.signal) },
            uColorDrafting: {
                value: new Vector3(...HARMONIC_COLORS.drafting),
            },
        };

        const material = new ShaderMaterial({
            vertexShader: HARMONIC_VERTEX_SHADER,
            fragmentShader: HARMONIC_FRAGMENT_SHADER,
            transparent: true,
            depthWrite: false,
            uniforms,
        });

        const mesh = new Mesh(geometry, material);
        mesh.rotation.x = -0.32;
        scene.add(mesh);

        container.replaceChildren(renderer.domElement);

        this.renderer = renderer;
        this.scene = scene;
        this.camera = camera;
        this.geometry = geometry;
        this.material = material;
        this.mesh = mesh;
        this.uniforms = uniforms;
        this.disposed = false;

        document.addEventListener(
            'visibilitychange',
            this.handleVisibilityChange
        );
        this.renderSingleFrame();
        this.startLoop();

        return true;
    }

    setPreset(presetId: HarmonicPresetId): void {
        if (!this.uniforms) return;
        const preset = getPresetMeta(presetId);
        this.uniforms.uPreset.value = preset.uniformIndex;
        this.uniforms.uFrequency.value = preset.frequency;
        this.uniforms.uContourDensity.value = preset.contourDensity;
        this.triggerPulse(0, 0);
        this.renderSingleFrame();
    }

    setPointer(normX: number, normY: number): void {
        this.targetPointer.set(
            Math.max(-0.9, Math.min(0.9, normX)),
            Math.max(-0.9, Math.min(0.9, normY))
        );
    }

    triggerPulse(normX: number, normY: number): void {
        if (!this.uniforms) return;
        this.uniforms.uPulseOrigin.value.set(normX, normY);
        this.pulseStrength = 1.0;
        this.uniforms.uPulseStrength.value = 1.0;
    }

    resize(width: number, height: number): void {
        if (!this.renderer || !this.camera || width <= 0 || height <= 0) return;
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        this.renderer.setSize(width, height, false);
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();

        const nextSegments = getSegmentCount(width);
        if (nextSegments !== this.currentSegments && this.mesh) {
            this.currentSegments = nextSegments;
            const nextGeometry = new PlaneGeometry(
                2.65,
                2.65,
                nextSegments,
                nextSegments
            );
            this.mesh.geometry = nextGeometry;
            this.geometry?.dispose();
            this.geometry = nextGeometry;
        }
        this.renderSingleFrame();
    }

    setPaused(paused: boolean): void {
        this.paused = paused;
        if (this.shouldAnimate()) {
            this.startLoop();
        } else {
            this.stopLoop();
        }
    }

    setInViewport(visible: boolean): void {
        this.inViewport = visible;
        if (this.shouldAnimate()) {
            this.startLoop();
        } else {
            this.stopLoop();
        }
    }

    dispose(): void {
        if (this.disposed) return;
        this.disposed = true;
        this.stopLoop();

        document.removeEventListener(
            'visibilitychange',
            this.handleVisibilityChange
        );

        if (this.mesh && this.scene) {
            this.scene.remove(this.mesh);
        }
        this.geometry?.dispose();
        this.material?.dispose();
        this.renderer?.dispose();
        this.renderer?.domElement.remove();

        this.geometry = null;
        this.material = null;
        this.mesh = null;
        this.uniforms = null;
        this.camera = null;
        this.scene = null;
        this.renderer = null;
        this.container = null;
    }

    private shouldAnimate(): boolean {
        return (
            !this.disposed &&
            !this.paused &&
            !this.hiddenByTab &&
            this.inViewport
        );
    }

    private startLoop(): void {
        if (this.rafId !== null || !this.shouldAnimate()) return;
        this.lastTick = performance.now();
        const tick = (now: number) => {
            if (!this.shouldAnimate()) {
                this.rafId = null;
                return;
            }
            const delta = Math.min((now - this.lastTick) / 1000, 0.05);
            this.lastTick = now;
            this.elapsed += delta;
            this.stepUniforms(delta);
            this.renderSingleFrame();
            this.rafId = window.requestAnimationFrame(tick);
        };
        this.rafId = window.requestAnimationFrame(tick);
    }

    private stopLoop(): void {
        if (this.rafId !== null) {
            window.cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
    }

    private stepUniforms(delta: number): void {
        if (!this.uniforms) return;
        this.currentPointer.lerp(this.targetPointer, 0.06);
        this.pulseStrength = Math.max(0, this.pulseStrength - delta * 1.4);
        this.uniforms.uTime.value = this.elapsed;
        this.uniforms.uPointer.value.copy(this.currentPointer);
        this.uniforms.uPulseStrength.value = this.pulseStrength;
    }

    private renderSingleFrame(): void {
        if (!this.renderer || !this.scene || !this.camera) return;
        this.renderer.render(this.scene, this.camera);
    }
}
