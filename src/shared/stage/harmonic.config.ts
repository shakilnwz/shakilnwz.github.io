export type HarmonicPresetId = 'wave' | 'contour' | 'lattice';

export type HarmonicPresetMeta = {
    id: HarmonicPresetId;
    code: string;
    label: string;
    uniformIndex: number;
    frequency: number;
    contourDensity: number;
};

const DEFAULT_PRESET: HarmonicPresetMeta = {
    id: 'wave',
    code: '01 WAVE',
    label: 'Dual-source wave interference',
    uniformIndex: 0,
    frequency: 11.5,
    contourDensity: 14.0,
};

export const HARMONIC_PRESETS: readonly HarmonicPresetMeta[] = [
    DEFAULT_PRESET,
    {
        id: 'contour',
        code: '02 CONTOUR',
        label: 'Steep topographic relief map',
        uniformIndex: 1,
        frequency: 7.5,
        contourDensity: 20.0,
    },
    {
        id: 'lattice',
        code: '03 LATTICE',
        label: 'Orthogonal phase-shifted drafting grid',
        uniformIndex: 2,
        frequency: 13.0,
        contourDensity: 12.0,
    },
] as const;

export const HARMONIC_COLORS = {
    graphite: [20 / 255, 20 / 255, 19 / 255] as const,
    signal: [184 / 255, 50 / 255, 34 / 255] as const,
    drafting: [30 / 255, 58 / 255, 95 / 255] as const,
};

export function getPresetMeta(id: HarmonicPresetId): HarmonicPresetMeta {
    return HARMONIC_PRESETS.find((item) => item.id === id) ?? DEFAULT_PRESET;
}

export function getSegmentCount(width: number): number {
    if (width < 768) return 56;
    return 96;
}
