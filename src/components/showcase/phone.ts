import * as THREE from "three";

/** One unit tall, screen facing +z. */
const H = 1;
const W = 0.478;
const DEPTH = 0.046;
const R = 0.072;

function rounded(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

/** A flat rounded face whose texture fills it edge to edge. */
function face(w: number, h: number, r: number) {
  const g = new THREE.ShapeGeometry(rounded(w, h, r), 24);
  const p = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  }
  return g;
}

/** The back: dark glass with the site's initials. */
function backTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 1071;
  const x = c.getContext("2d")!;
  const g = x.createLinearGradient(0, 0, 512, 1071);
  g.addColorStop(0, "#2a2560");
  g.addColorStop(0.55, "#141a3a");
  g.addColorStop(1, "#080a16");
  x.fillStyle = g;
  x.fillRect(0, 0, 512, 1071);
  x.fillStyle = "#8fb4ff";
  x.font = "700 120px system-ui, sans-serif";
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillText("EL", 256, 560);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function makePhone(env: THREE.Texture) {
  const group = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({
    color: "#d3e0ee",
    metalness: 1,
    roughness: 0.27,
    envMap: env,
    envMapIntensity: 2.1,
  });
  const bevel = 0.013;
  const body = new THREE.ExtrudeGeometry(rounded(W - bevel * 2, H - bevel * 2, R - bevel), {
    depth: DEPTH - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 6,
    curveSegments: 28,
  });
  body.translate(0, 0, -(DEPTH - bevel * 2) / 2);
  group.add(new THREE.Mesh(body, metal));

  const front = DEPTH / 2;
  const add = (g: THREE.BufferGeometry, m: THREE.Material, z: number, back = false) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.position.z = back ? -z : z;
    if (back) mesh.rotation.y = Math.PI;
    group.add(mesh);
    return mesh;
  };
  add(face(W - 0.02, H - 0.02, R - 0.01), new THREE.MeshBasicMaterial({ color: "#020305" }), front + 0.0006);

  const screen = new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false });
  add(face(W - 0.04, H - 0.04, R - 0.02), screen, front + 0.0014);

  // Glass over the screen: nothing but reflections.
  const glass = new THREE.MeshPhysicalMaterial({
    color: "#000000",
    roughness: 0.06,
    metalness: 0,
    envMap: env,
    envMapIntensity: 0.9,
    transparent: true,
    opacity: 0.16,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  add(face(W - 0.02, H - 0.02, R - 0.01), glass, front + 0.0024);

  // Camera dot
  const dot = new THREE.Mesh(new THREE.CircleGeometry(0.011, 24), new THREE.MeshBasicMaterial({ color: "#020305" }));
  dot.position.set(0, H / 2 - 0.045, front + 0.002);
  group.add(dot);

  add(
    face(W - 0.02, H - 0.02, R - 0.01),
    new THREE.MeshPhysicalMaterial({
      map: backTexture(),
      roughness: 0.32,
      metalness: 0.35,
      clearcoat: 0.7,
      clearcoatRoughness: 0.2,
      envMap: env,
      envMapIntensity: 0.9,
    }),
    front + 0.0006,
    true
  );

  // Cameras on the back
  const lensGlass = new THREE.MeshPhysicalMaterial({ color: "#04070d", roughness: 0.05, metalness: 0.4, clearcoat: 1, envMap: env });
  for (const [x, y, r] of [[0.135, 0.385, 0.047], [0.135, 0.265, 0.047], [0.03, 0.325, 0.036]]) {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.05, 0.018, 40), metal);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(x, y, -front - 0.008);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.82, r * 0.82, 0.02, 40), lensGlass);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(x, y, -front - 0.009);
    group.add(ring, lens);
  }

  // Side buttons
  for (const [side, y, h] of [[1, 0.17, 0.1], [-1, 0.24, 0.06], [-1, 0.15, 0.06]]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.008, h, 0.016), metal);
    b.position.set((side * W) / 2, y, 0);
    group.add(b);
  }

  return {
    group,
    setScreen(t: THREE.Texture) {
      screen.map = t;
      screen.needsUpdate = true;
    },
  };
}
