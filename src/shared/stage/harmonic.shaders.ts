export const HARMONIC_VERTEX_SHADER = /* glsl */ `
uniform float uTime;
uniform float uPreset;
uniform float uFrequency;
uniform vec2 uPointer;
uniform vec2 uPulseOrigin;
uniform float uPulseStrength;

varying float vElevation;
varying vec2 vUv;

void main() {
    vUv = uv;
    vec2 p = (uv - 0.5) * 2.0;

    float d1 = length(p - vec2(-0.34, 0.22));
    float d2 = length(p - uPointer);

    float waveField = sin(d1 * uFrequency - uTime * 1.15) * 0.52
        + sin(d2 * (uFrequency * 0.88) + uTime * 0.95) * 0.48;

    float contourField = sin(p.x * 4.2 + uTime * 0.45) * cos(p.y * 4.2 - uTime * 0.35) * 0.72
        + sin(length(p - uPointer * 0.65) * 9.0 - uTime * 0.8) * 0.28;

    float latticeField = (cos(p.x * uFrequency + uTime * 0.65)
        + cos(p.y * uFrequency - uTime * 0.65)) * 0.45
        + sin((p.x + p.y) * 5.0 + dot(p, uPointer) * 2.5) * 0.25;

    float field = waveField;
    if (uPreset > 0.5 && uPreset < 1.5) {
        field = contourField;
    } else if (uPreset >= 1.5) {
        field = latticeField;
    }

    float pulseDist = length(p - uPulseOrigin);
    float pulse = sin(pulseDist * 14.0 - (1.0 - uPulseStrength) * 10.0)
        * exp(-pulseDist * 2.4)
        * uPulseStrength
        * 0.65;

    float elevation = field + pulse;
    vElevation = elevation;

    vec3 displaced = position;
    displaced.z += elevation * 0.14;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
}
`;

export const HARMONIC_FRAGMENT_SHADER = /* glsl */ `
uniform float uContourDensity;
uniform float uPreset;
uniform vec3 uColorGraphite;
uniform vec3 uColorSignal;
uniform vec3 uColorDrafting;

varying float vElevation;
varying vec2 vUv;

float contourLine(float value, float density, float thickness) {
    float scaled = value * density;
    float deriv = max(fwidth(scaled), 0.0001);
    float dist = abs(fract(scaled - 0.5) - 0.5) / deriv;
    return 1.0 - smoothstep(0.0, thickness, dist);
}

void main() {
    float primary = contourLine(vElevation, uContourDensity, 1.25);
    float secondary = contourLine(vElevation + 0.08, uContourDensity * 0.5, 1.0) * 0.32;

    float crestMask = smoothstep(0.68, 1.05, abs(vElevation));
    float edgeFade = smoothstep(0.0, 0.08, vUv.x)
        * smoothstep(1.0, 0.92, vUv.x)
        * smoothstep(0.0, 0.08, vUv.y)
        * smoothstep(1.0, 0.92, vUv.y);

    vec3 lineColor = mix(uColorGraphite, uColorDrafting, secondary * 0.55);
    lineColor = mix(lineColor, uColorSignal, crestMask);

    float latticeBias = uPreset >= 1.5 ? 0.15 : 0.0;
    float alpha = clamp((primary * 0.78 + secondary + latticeBias * primary) * edgeFade, 0.0, 0.92);

    if (alpha < 0.015) {
        discard;
    }

    gl_FragColor = vec4(lineColor, alpha);
}
`;
