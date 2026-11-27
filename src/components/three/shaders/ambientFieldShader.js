export const AMBIENT_FIELD_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uPulse;
  uniform vec2 uPointer;
  uniform vec2 uPulseOrigin;

  varying float vElevation;
  varying float vFocus;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float slowTime = uTime * 0.24;
    float waveA = sin(pos.x * 0.44 + slowTime) * cos(pos.y * 0.52 - slowTime * 0.72);
    float waveB = sin((pos.x * 0.72 - pos.y * 0.58) + slowTime * 0.65) * 0.5;
    float waveC = cos(length(pos.xy * vec2(0.32, 0.44)) - slowTime * 0.5) * 0.35;

    vec2 cursorWorld = uPointer * vec2(6.5, 4.0);
    float cursorDist = length(pos.xy - cursorWorld);
    float cursorInfluence = exp(-cursorDist * cursorDist * 0.16);

    vec2 pulseWorld = uPulseOrigin * vec2(6.5, 4.0);
    float pulseDist = length(pos.xy - pulseWorld);
    float pulseWave = sin(pulseDist * 2.8 - (1.0 - uPulse) * 10.0)
      * exp(-pulseDist * 0.38)
      * uPulse;

    float elevation = (waveA * 0.48 + waveB * 0.34 + waveC * 0.28)
      * (1.0 - uScroll * 0.45);
    elevation += cursorInfluence * 0.62 + pulseWave * 0.45;

    pos.z += elevation;

    vElevation = elevation;
    vFocus = clamp(cursorInfluence + abs(pulseWave) * 0.85, 0.0, 1.0);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const AMBIENT_FIELD_FRAGMENT_SHADER = /* glsl */ `
  uniform float uScroll;
  uniform float uAccent;

  varying float vElevation;
  varying float vFocus;
  varying vec2 vUv;

  void main() {
    float density = 6.2;
    float scaled = vElevation * density;
    float gridDist = abs(fract(scaled - 0.5) - 0.5);
    float deriv = max(fwidth(scaled), 0.0001);
    float minorLine = 1.0 - smoothstep(0.0, deriv * 1.85, gridDist);
    float minorHalo = 1.0 - smoothstep(0.0, deriv * 5.2, gridDist);

    float majorScaled = vElevation * (density * 0.25);
    float majorDist = abs(fract(majorScaled - 0.5) - 0.5);
    float majorDeriv = max(fwidth(majorScaled), 0.0001);
    float majorLine = 1.0 - smoothstep(0.0, majorDeriv * 2.1, majorDist);
    float majorHalo = 1.0 - smoothstep(0.0, majorDeriv * 6.0, majorDist);

    vec3 obsidian = vec3(0.025, 0.032, 0.055);
    vec3 hairline = vec3(0.090, 0.145, 0.300);
    vec3 navy = vec3(0.055, 0.184, 0.451);       // #0E2F73
    vec3 periwinkle = vec3(0.447, 0.529, 0.992); // #7287FD

    vec3 baseTone = mix(vec3(0.0), obsidian, smoothstep(-0.6, 0.9, vElevation) * 0.55);
    vec3 lineColor = mix(hairline, navy * 1.45, 0.4 + (1.0 - uAccent) * 0.2);
    lineColor = mix(lineColor, periwinkle, vFocus * (0.58 + uAccent * 0.30));

    float lineAlpha = minorLine * 0.24 + majorLine * 0.38 + (minorHalo * 0.09 + majorHalo * 0.14);

    vec2 centered = (vUv - 0.5) * vec2(1.05, 1.25);
    float vignette = 1.0 - smoothstep(0.16, 0.82, length(centered));
    float scrollFade = clamp(1.0 - uScroll * 0.72, 0.20, 1.0);

    vec3 finalColor = mix(baseTone, lineColor, clamp(lineAlpha, 0.0, 1.0));
    float finalAlpha = clamp((0.16 + lineAlpha * 0.74) * vignette * scrollFade, 0.0, 0.88);

    gl_FragColor = vec4(finalColor, finalAlpha);
  }
`;
