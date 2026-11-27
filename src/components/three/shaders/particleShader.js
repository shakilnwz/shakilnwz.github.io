export const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uTopology;
  uniform float uHarmonic;
  uniform float uVector;
  uniform float uResonance;
  uniform float uFrequency;
  uniform float uAmplitude;
  uniform float uScatter;
  uniform float uPixelRatio;
  uniform vec2 uPointer;

  varying float vElevation;
  varying float vScatter;

  float hash13(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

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

  void main() {
    vec3 dir = normalize(length(position) > 0.0001 ? position : vec3(0.0, 0.0, 1.0));
    float dTopo = evalTopology(position, uFrequency);
    float dHarm = evalHarmonic(position, uFrequency, uTime);
    float dVec = evalVector(position, uFrequency, uTime);
    float blended = dTopo * uTopology + dHarm * uHarmonic + dVec * uVector;

    vec3 pointerDir = normalize(vec3(uPointer.x * 0.85, uPointer.y * 0.85, 0.9));
    float pointerPull = pow(max(dot(dir, pointerDir), 0.0), 3.5) * 0.08;
    float disp = blended * uAmplitude * (0.36 + uResonance * 0.74) + pointerPull;

    float h = hash13(position * 9.3 + normal * 3.1);
    float angle = h * 6.28318 + uTime * 0.25;
    vec3 tangent = normalize(cross(normal, abs(normal.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
    vec3 bitangent = cross(normal, tangent);
    vec3 swirlOffset = (tangent * cos(angle) + bitangent * sin(angle)) * (uScatter * (0.28 + h * 0.68));

    vec3 scatterDir = normalize(mix(normal, dir, 0.45));
    vec3 worldLocal = position + dir * (disp * 0.58) + scatterDir * (0.012 + uScatter * (0.55 + h * 1.25)) + swirlOffset;

    vec4 mvPosition = modelViewMatrix * vec4(worldLocal, 1.0);
    vElevation = disp;
    vScatter = uScatter;

    float baseSize = mix(2.0, 4.0, h) * (1.0 + uScatter * 0.55);
    gl_PointSize = clamp(baseSize * uPixelRatio * (6.2 / max(-mvPosition.z, 1.2)), 1.5, 8.5);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uOpacity;
  uniform float uAccentMix;

  varying float vElevation;
  varying float vScatter;

  void main() {
    vec2 centered = gl_PointCoord - 0.5;
    float dist = length(centered);
    if (dist > 0.5) discard;

    float alpha = pow(1.0 - smoothstep(0.0, 0.5, dist), 1.65) * uOpacity;

    vec3 navy = vec3(0.055, 0.184, 0.451);       // #0E2F73
    vec3 periwinkle = vec3(0.447, 0.529, 0.992); // #7287FD
    vec3 ice = vec3(0.792, 0.824, 1.000);        // #CAD2FF

    float crest = smoothstep(-0.02, 0.14, vElevation);
    vec3 color = mix(mix(navy, periwinkle, 0.65), ice, clamp(crest * 0.65 + vScatter * 0.35 + uAccentMix * 0.2, 0.0, 1.0));

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.92));
  }
`;
