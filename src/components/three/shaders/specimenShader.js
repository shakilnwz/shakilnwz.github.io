const DISPLACEMENT_HELPERS = /* glsl */ `
  uniform float uTime;
  uniform float uTopology;
  uniform float uHarmonic;
  uniform float uVector;
  uniform float uResonance;
  uniform float uFrequency;
  uniform float uAmplitude;
  uniform vec2 uPointer;

  float evalTopology(vec3 p, float freq) {
    float cell = sin(p.x * freq * 1.35) * cos(p.y * freq * 1.35) * cos(p.z * freq * 1.8);
    float terrace = floor(cell * 4.5 + 0.5) / 4.5;
    float ridge = abs(sin((p.x + p.y) * freq * 1.15) * cos((p.y - p.x) * freq * 1.15));
    return mix(cell, terrace, 0.45) * 0.65 + ridge * 0.35;
  }

  float evalHarmonic(vec3 p, float freq, float t) {
    float s1 = sin(p.x * freq + t * 0.9) * cos(p.y * freq * 1.1 - t * 0.68);
    float s2 = sin(length(p.xy) * freq * 1.4 - t * 0.95) * 0.55;
    float s3 = cos(p.z * freq * 2.2 + t * 0.5) * 0.3;
    return (s1 + s2 + s3) * 0.5;
  }

  float evalVector(vec3 p, float freq, float t) {
    float axial = cos((p.y + p.x * 0.65) * freq * 1.55 - t * 0.6);
    float flutes = pow(abs(axial), 1.8) * sign(axial);
    float lattice = sin((p.x - p.z) * freq * 1.35 + t * 0.45) * 0.35;
    return flutes * 0.68 + lattice;
  }

  float evalField(vec3 p) {
    float freq = uFrequency;
    float t = uTime;

    float dTopo = evalTopology(p, freq);
    float dHarm = evalHarmonic(p, freq, t);
    float dVec = evalVector(p, freq, t);

    float blended = dTopo * uTopology + dHarm * uHarmonic + dVec * uVector;

    vec3 n = normalize(length(p) > 0.0001 ? p : vec3(0.0, 0.0, 1.0));
    vec3 pointerDir = normalize(vec3(uPointer.x * 0.85, uPointer.y * 0.85, 0.9));
    float pointerPull = pow(max(dot(n, pointerDir), 0.0), 3.5) * 0.08;

    float scale = uAmplitude * (0.36 + uResonance * 0.74);
    return blended * scale + pointerPull;
  }
`;

export const SPECIMEN_VERTEX_SHADER = /* glsl */ `
  uniform float uScatter;

  varying vec3 vNormalDir;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying float vDisplacement;

  ${DISPLACEMENT_HELPERS}

  void main() {
    vec3 dir = normalize(length(position) > 0.0001 ? position : vec3(0.0, 0.0, 1.0));
    float disp = evalField(position);

    float eps = 0.035;
    vec3 fieldGrad = vec3(
      evalField(position + vec3(eps, 0.0, 0.0)) - disp,
      evalField(position + vec3(0.0, eps, 0.0)) - disp,
      evalField(position + vec3(0.0, 0.0, eps)) - disp
    ) / eps;

    vec3 displaced = position + dir * (disp * (0.58 - uScatter * 0.24));
    vec3 perturbedNormal = normalize(normal - fieldGrad * 0.22);

    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalDir = normalize(normalMatrix * perturbedNormal);
    vLocalPos = displaced;
    vDisplacement = disp;

    gl_Position = projectionMatrix * mvPos;
  }
`;

export const SPECIMEN_FRAGMENT_SHADER = /* glsl */ `
  uniform float uResonance;
  uniform float uAccentMix;
  uniform float uOpacity;
  uniform float uWireframeMix;
  uniform float uIsBlade;

  varying vec3 vNormalDir;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying float vDisplacement;

  void main() {
    vec3 N = normalize(vNormalDir);
    vec3 V = normalize(vViewPos);

    float ndotv = max(dot(N, V), 0.0);
    float fresnel = pow(1.0 - ndotv, 2.05);

    vec3 keyLight = normalize(vec3(0.65, 0.85, 0.65));
    vec3 fillLight = normalize(vec3(-0.75, -0.35, 0.45));

    float keyDiff = max(dot(N, keyLight), 0.0);
    float fillDiff = max(dot(N, fillLight), 0.0);

    vec3 halfVec = normalize(keyLight + V);
    float spec = pow(max(dot(N, halfVec), 0.0), 36.0);
    float broadSheen = pow(max(dot(N, halfVec), 0.0), 8.0);

    // Frosted optical contour strata
    float strataCoord = vDisplacement * 26.0 + (vLocalPos.z * 8.0 + vLocalPos.y * 3.5);
    float strataDist = abs(fract(strataCoord - 0.5) - 0.5);
    float strataWidth = max(fwidth(strataCoord), 0.0001);
    float contour = 1.0 - smoothstep(0.0, strataWidth * 1.45, strataDist);

    // Light-variant SVG colors (#0E2F73 deep cobalt chevron, #7287FD periwinkle blade)
    vec3 navyDeep = vec3(0.032, 0.105, 0.275);
    vec3 navyLight = vec3(0.055, 0.184, 0.451);   // #0E2F73
    vec3 periwinkle = vec3(0.447, 0.529, 0.992);  // #7287FD
    vec3 iceGlow = vec3(0.792, 0.824, 1.000);     // #CAD2FF

    vec3 baseDark = mix(navyDeep, vec3(0.145, 0.195, 0.460), uIsBlade);
    vec3 baseLit = mix(navyLight, periwinkle, uIsBlade);
    vec3 rimColor = mix(periwinkle, iceGlow, uIsBlade * 0.72);

    vec3 surface = mix(baseDark, baseLit, keyDiff * 0.74 + broadSheen * 0.36);
    surface += mix(navyLight, periwinkle, 0.55) * (fillDiff * 0.34 + fresnel * 0.35);
    surface += iceGlow * (spec * 0.52 + broadSheen * 0.14);

    float ridgeMask = smoothstep(-0.02, 0.14, vDisplacement);
    vec3 contourColor = mix(baseLit, rimColor, ridgeMask * (0.45 + uAccentMix * 0.35));
    surface = mix(surface, contourColor, contour * (0.28 + uResonance * 0.22));

    // Optical glass Fresnel bevel glow
    surface += rimColor * fresnel * (0.46 + uAccentMix * 0.32 + uResonance * 0.16);
    surface = mix(
      surface,
      mix(navyDeep, periwinkle, fresnel * 0.65),
      uWireframeMix * 0.35
    );

    // Smoked optical glass translucency: airy center, luminous beveled edges
    float baseGlass = mix(0.48, 0.54, uIsBlade);
    float glassAlpha = mix(
      baseGlass,
      0.96,
      clamp(fresnel * 1.1 + spec * 0.85 + contour * 0.28 + uWireframeMix * 0.2, 0.0, 1.0)
    );

    float finalAlpha = uOpacity * glassAlpha;
    gl_FragColor = vec4(surface, clamp(finalAlpha, 0.0, 1.0));
  }
`;

export const WIREFRAME_VERTEX_SHADER = /* glsl */ `
  uniform float uScatter;

  varying float vDisplacement;

  ${DISPLACEMENT_HELPERS}

  void main() {
    vec3 dir = normalize(length(position) > 0.0001 ? position : vec3(0.0, 0.0, 1.0));
    float disp = evalField(position);
    vec3 displaced = position + dir * (disp * 0.58 + uScatter * 0.09) + normal * 0.0025;
    vDisplacement = disp;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`;

export const WIREFRAME_FRAGMENT_SHADER = /* glsl */ `
  uniform float uWireframeOpacity;
  uniform float uAccentMix;

  varying float vDisplacement;

  void main() {
    vec3 navy = vec3(0.055, 0.184, 0.451);       // #0E2F73
    vec3 periwinkle = vec3(0.447, 0.529, 0.992); // #7287FD
    vec3 ice = vec3(0.792, 0.824, 1.000);        // #CAD2FF

    float crest = smoothstep(-0.08, 0.16, vDisplacement);
    vec3 col = mix(mix(navy, periwinkle, 0.6), ice, crest * (0.45 + uAccentMix * 0.35));
    gl_FragColor = vec4(col, clamp(uWireframeOpacity, 0.0, 1.0));
  }
`;

export const HALO_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const HALO_FRAGMENT_SHADER = /* glsl */ `
  uniform float uOpacity;
  uniform float uAccentMix;
  uniform float uTime;

  varying vec2 vUv;

  void main() {
    vec2 centered = vUv - 0.5;
    float dist = length(centered) * 2.0;

    float navyGlow = exp(-dist * dist * 2.8);
    vec2 accentOffset = centered - vec2(0.08 * cos(uTime * 0.4), 0.08 * sin(uTime * 0.35));
    float accentDist = length(accentOffset) * 2.2;
    float accentGlow = exp(-accentDist * accentDist * 4.2);

    vec3 navy = vec3(0.055, 0.184, 0.451);       // #0E2F73
    vec3 periwinkle = vec3(0.447, 0.529, 0.992); // #7287FD

    vec3 color = navy * (0.95 * navyGlow) + periwinkle * (0.36 * accentGlow * (0.65 + uAccentMix * 0.45));
    float alpha = clamp((navyGlow * 0.42 + accentGlow * 0.24) * uOpacity, 0.0, 0.65);

    gl_FragColor = vec4(color, alpha);
  }
`;
