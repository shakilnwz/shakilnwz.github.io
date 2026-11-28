import { getPresetMeta, type HarmonicPresetId } from './harmonic.config';

type HarmonicStaticFallbackProps = {
    preset?: HarmonicPresetId;
    statusLabel?: string;
};

const CONTOUR_ELLIPSES = [
    { rx: 148, ry: 88, stroke: '#141413', opacity: 0.18 },
    { rx: 124, ry: 72, stroke: '#141413', opacity: 0.28 },
    { rx: 100, ry: 56, stroke: '#141413', opacity: 0.4 },
    { rx: 76, ry: 42, stroke: '#1E3A5F', opacity: 0.52 },
    { rx: 52, ry: 28, stroke: '#B83222', opacity: 0.85 },
    { rx: 28, ry: 15, stroke: '#B83222', opacity: 0.95 },
];

export function HarmonicStaticFallback({
    preset = 'wave',
    statusLabel = 'STATIC BLUEPRINT',
}: HarmonicStaticFallbackProps) {
    const active = getPresetMeta(preset);

    return (
        <div
            data-testid="harmonic-static-fallback"
            className="bg-canvas flex h-full min-h-[340px] flex-col justify-between lg:min-h-[520px]"
        >
            <div className="border-border-structural flex items-center justify-between border-b px-4 py-2.5">
                <span className="font-technical text-ink-muted text-[11px] font-medium tracking-[0.09em] uppercase">
                    HARMONIC FIELD · {active.code}
                </span>
                <span className="font-technical text-ink-muted text-[11px] font-medium tracking-[0.09em] uppercase">
                    {statusLabel}
                </span>
            </div>

            <div className="relative flex flex-1 items-center justify-center p-6">
                <svg
                    viewBox="0 0 360 240"
                    className="h-full max-h-[320px] w-full"
                    role="img"
                    aria-label="Static topographic harmonic interference contour plot"
                >
                    <line
                        x1="20"
                        y1="120"
                        x2="340"
                        y2="120"
                        stroke="#141413"
                        strokeOpacity="0.14"
                        strokeDasharray="3 4"
                    />
                    <line
                        x1="180"
                        y1="18"
                        x2="180"
                        y2="222"
                        stroke="#141413"
                        strokeOpacity="0.14"
                        strokeDasharray="3 4"
                    />
                    {CONTOUR_ELLIPSES.map((ring, idx) => (
                        <ellipse
                            key={ring.rx}
                            cx={idx % 2 === 0 ? 168 : 186}
                            cy={idx % 2 === 0 ? 116 : 124}
                            rx={ring.rx}
                            ry={ring.ry}
                            fill="none"
                            stroke={ring.stroke}
                            strokeOpacity={ring.opacity}
                            strokeWidth={idx >= 4 ? 1.5 : 1}
                        />
                    ))}
                    <circle cx="186" cy="124" r="3" fill="#B83222" />
                    <circle cx="144" cy="108" r="2.5" fill="#1E3A5F" />
                </svg>
            </div>

            <div className="border-border-structural flex h-8 items-center justify-between border-t px-4">
                <span className="font-technical text-ink-muted text-[11px] tracking-[0.08em] uppercase">
                    {active.label}
                </span>
                <span className="font-technical text-signal text-[11px] font-medium tracking-[0.08em] uppercase">
                    SVG PARITY
                </span>
            </div>
        </div>
    );
}
