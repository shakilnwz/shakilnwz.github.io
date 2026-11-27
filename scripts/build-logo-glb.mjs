import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const svgPath = path.join(rootDir, 'src/assets/icons/logo.svg');
const outPath = path.join(rootDir, 'public/models/sn-logo.glb');

// Minimal FileReader polyfill for Three.js GLTFExporter in Node.js
if (typeof globalThis.FileReader === 'undefined') {
  globalThis.FileReader = class NodeFileReader {
    readAsArrayBuffer(blob) {
      blob.arrayBuffer().then((buf) => {
        this.result = buf;
        this.onloadend?.({ target: this });
        this.onload?.({ target: this });
      });
    }
    readAsDataURL(blob) {
      blob.arrayBuffer().then((buf) => {
        const base64 = Buffer.from(buf).toString('base64');
        this.result = `data:${blob.type || 'application/octet-stream'};base64,${base64}`;
        this.onloadend?.({ target: this });
        this.onload?.({ target: this });
      });
    }
  };
}

/**
 * Parse polygon SVG path data (M, L, H, V, Z) into centered Three.js 2D points.
 */
function parsePolygonPath(d, viewBox) {
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+)(?:[eE][-+]?\d+)?/g) || [];
  const points = [];
  let cmd = '';
  let i = 0;
  let x = 0;
  let y = 0;

  const toScene = (svgX, svgY) => {
    const scale = 2.65 / Math.max(viewBox.width, viewBox.height);
    const cx = viewBox.minX + viewBox.width / 2;
    const cy = viewBox.minY + viewBox.height / 2;
    return new THREE.Vector2((svgX - cx) * scale, -(svgY - cy) * scale);
  };

  while (i < tokens.length) {
    const token = tokens[i];
    if (/^[a-zA-Z]$/.test(token)) {
      cmd = token;
      i += 1;
      if (cmd === 'Z' || cmd === 'z') continue;
    }

    if (cmd === 'M' || cmd === 'L') {
      x = parseFloat(tokens[i++]);
      y = parseFloat(tokens[i++]);
      points.push(toScene(x, y));
      if (cmd === 'M') cmd = 'L';
    } else if (cmd === 'm' || cmd === 'l') {
      x += parseFloat(tokens[i++]);
      y += parseFloat(tokens[i++]);
      points.push(toScene(x, y));
      if (cmd === 'm') cmd = 'l';
    } else if (cmd === 'H') {
      x = parseFloat(tokens[i++]);
      points.push(toScene(x, y));
    } else if (cmd === 'h') {
      x += parseFloat(tokens[i++]);
      points.push(toScene(x, y));
    } else if (cmd === 'V') {
      y = parseFloat(tokens[i++]);
      points.push(toScene(x, y));
    } else if (cmd === 'v') {
      y += parseFloat(tokens[i++]);
      points.push(toScene(x, y));
    } else {
      throw new Error(`Unsupported SVG path command "${cmd}" in ${svgPath}`);
    }
  }

  return points;
}

/**
 * Subdivide triangles whose longest edge exceeds maxEdge while preserving
 * flat face normals and crisp beveled crease boundaries.
 */
function subdivideGeometry(sourceGeo, maxEdge = 0.085, maxPasses = 5) {
  let nonIndexed = sourceGeo.index ? sourceGeo.toNonIndexed() : sourceGeo.clone();
  nonIndexed.computeVertexNormals();

  for (let pass = 0; pass < maxPasses; pass++) {
    const posAttr = nonIndexed.getAttribute('position');
    const normAttr = nonIndexed.getAttribute('normal');
    const uvAttr = nonIndexed.getAttribute('uv');

    const newPositions = [];
    const newNormals = [];
    const newUvs = [];
    let didSplit = false;

    const p0 = new THREE.Vector3();
    const p1 = new THREE.Vector3();
    const p2 = new THREE.Vector3();
    const n0 = new THREE.Vector3();
    const n1 = new THREE.Vector3();
    const n2 = new THREE.Vector3();
    const uv0 = new THREE.Vector2();
    const uv1 = new THREE.Vector2();
    const uv2 = new THREE.Vector2();

    const pushVert = (p, n, uv) => {
      newPositions.push(p.x, p.y, p.z);
      newNormals.push(n.x, n.y, n.z);
      if (uvAttr) newUvs.push(uv.x, uv.y);
    };

    for (let i = 0; i < posAttr.count; i += 3) {
      p0.fromBufferAttribute(posAttr, i);
      p1.fromBufferAttribute(posAttr, i + 1);
      p2.fromBufferAttribute(posAttr, i + 2);

      n0.fromBufferAttribute(normAttr, i);
      n1.fromBufferAttribute(normAttr, i + 1);
      n2.fromBufferAttribute(normAttr, i + 2);

      if (uvAttr) {
        uv0.fromBufferAttribute(uvAttr, i);
        uv1.fromBufferAttribute(uvAttr, i + 1);
        uv2.fromBufferAttribute(uvAttr, i + 2);
      }

      const d01 = p0.distanceTo(p1);
      const d12 = p1.distanceTo(p2);
      const d20 = p2.distanceTo(p0);
      const longest = Math.max(d01, d12, d20);

      if (longest <= maxEdge) {
        pushVert(p0, n0, uv0);
        pushVert(p1, n1, uv1);
        pushVert(p2, n2, uv2);
        continue;
      }

      didSplit = true;
      const p01 = p0.clone().add(p1).multiplyScalar(0.5);
      const p12 = p1.clone().add(p2).multiplyScalar(0.5);
      const p20 = p2.clone().add(p0).multiplyScalar(0.5);

      const n01 = n0.clone().add(n1).normalize();
      const n12 = n1.clone().add(n2).normalize();
      const n20 = n2.clone().add(n0).normalize();

      const uv01 = uv0.clone().add(uv1).multiplyScalar(0.5);
      const uv12 = uv1.clone().add(uv2).multiplyScalar(0.5);
      const uv20 = uv2.clone().add(uv0).multiplyScalar(0.5);

      // 4-way midpoint subdivision
      pushVert(p0, n0, uv0);
      pushVert(p01, n01, uv01);
      pushVert(p20, n20, uv20);

      pushVert(p01, n01, uv01);
      pushVert(p1, n1, uv1);
      pushVert(p12, n12, uv12);

      pushVert(p20, n20, uv20);
      pushVert(p12, n12, uv12);
      pushVert(p2, n2, uv2);

      pushVert(p01, n01, uv01);
      pushVert(p12, n12, uv12);
      pushVert(p20, n20, uv20);
    }

    const nextGeo = new THREE.BufferGeometry();
    nextGeo.setAttribute('position', new THREE.Float32BufferAttribute(newPositions, 3));
    nextGeo.setAttribute('normal', new THREE.Float32BufferAttribute(newNormals, 3));
    if (uvAttr) {
      nextGeo.setAttribute('uv', new THREE.Float32BufferAttribute(newUvs, 2));
    }

    nonIndexed.dispose();
    nonIndexed = nextGeo;

    if (!didSplit) break;
  }

  return nonIndexed;
}

function buildExtrudedMesh({ name, points, depth, zOffset, bevelSize, bevelThickness, material }) {
  const shape = new THREE.Shape();
  points.forEach((pt, idx) => {
    if (idx === 0) shape.moveTo(pt.x, pt.y);
    else shape.lineTo(pt.x, pt.y);
  });
  shape.closePath();

  const rawGeo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness,
    bevelSize,
    bevelSegments: 2,
    curveSegments: 8,
  });

  rawGeo.translate(0, 0, -depth / 2 + zOffset);
  const subdividedGeo = subdivideGeometry(rawGeo, 0.34, 2);
  rawGeo.dispose();

  const mesh = new THREE.Mesh(subdividedGeo, material);
  mesh.name = name;
  return mesh;
}

async function generate() {
  const svgRaw = fs.readFileSync(svgPath, 'utf8');
  const vbMatch = svgRaw.match(/viewBox="([^"]+)"/i);
  const [minX, minY, width, height] = vbMatch
    ? vbMatch[1].trim().split(/\s+/).map(Number)
    : [0, 0, 45, 40];
  const viewBox = { minX, minY, width, height };

  const pathMatches = [...svgRaw.matchAll(/<path[^>]*\bd="([^"]+)"[^>]*>/gi)];
  if (pathMatches.length < 2) {
    throw new Error(`Expected at least 2 paths in ${svgPath}, found ${pathMatches.length}`);
  }

  const chevronPoints = parsePolygonPath(pathMatches[0][1], viewBox);
  const bladePoints = parsePolygonPath(pathMatches[1][1], viewBox);

  const root = new THREE.Group();
  root.name = 'sn_logo_emblem';

  // Light-variant logo palette (#0E2F73 deep navy chevron, #7287FD periwinkle blade)
  const chevronMat = new THREE.MeshStandardMaterial({
    name: 'mat_chevron_navy',
    color: new THREE.Color('#0E2F73'),
    metalness: 0.65,
    roughness: 0.25,
  });

  const bladeMat = new THREE.MeshStandardMaterial({
    name: 'mat_blade_indigo',
    color: new THREE.Color('#7287FD'),
    metalness: 0.3,
    roughness: 0.18,
  });

  const chevronMesh = buildExtrudedMesh({
    name: 'logo_chevron',
    points: chevronPoints,
    depth: 0.34,
    zOffset: -0.06,
    bevelSize: 0.032,
    bevelThickness: 0.032,
    material: chevronMat,
  });

  const bladeMesh = buildExtrudedMesh({
    name: 'logo_blade',
    points: bladePoints,
    depth: 0.38,
    zOffset: 0.11,
    bevelSize: 0.036,
    bevelThickness: 0.036,
    material: bladeMat,
  });

  root.add(chevronMesh, bladeMesh);

  const exporter = new GLTFExporter();
  const glbBuffer = await exporter.parseAsync(root, { binary: true });

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, Buffer.from(glbBuffer));

  const chevronVerts = chevronMesh.geometry.getAttribute('position').count;
  const bladeVerts = bladeMesh.geometry.getAttribute('position').count;
  const sizeKb = (Buffer.byteLength(glbBuffer) / 1024).toFixed(2);
  console.log(
    `Generated ${path.relative(rootDir, outPath)} (${sizeKb} KB) | chevron verts: ${chevronVerts}, blade verts: ${bladeVerts}`
  );
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
