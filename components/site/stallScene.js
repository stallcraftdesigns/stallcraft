import * as THREE from "three";
import gsap from "gsap";
import { PLACEHOLDER, signText } from "./brand";

const ORANGE = 0xf36823;
const INK = 0x101214;
const HALL = 0xdfe2e3;

const paint = (color, extra) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...extra });

function box(w, h, d, material, x, y, z) {
  const geometry = new THREE.BoxGeometry(w, h, d);
  geometry.translate(0, h / 2, 0); // grow upwards from the floor
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

// Side fin modelled on the arch of a stall StallCraft built: a sweep with a round window.
function fin(white, orange, scale) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(-0.2, 2.6, 1.5, 4.5, 5.2, 4.7);
  shape.lineTo(5.2, 4.15);
  shape.bezierCurveTo(3.5, 3.9, 2.5, 2.4, 2.4, 0);
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(1.22, 1.45, 0.68, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const group = new THREE.Group();
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.4, bevelEnabled: false, curveSegments: 40 }), white);
  body.castShadow = body.receiveShadow = true;
  const lining = new THREE.Mesh(new THREE.CylinderGeometry(0.665, 0.665, 0.44, 48, 1, true), orange);
  lining.rotation.x = Math.PI / 2;
  lining.position.set(1.22, 1.45, 0.2);
  group.add(body, lining);
  group.rotation.y = Math.PI / 2;
  group.scale.setScalar(scale);
  const hinge = new THREE.Group();
  hinge.add(group);
  return hinge;
}

function textTexture(text, { color, size, width, height, font }) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = color;
  ctx.font = `800 ${size}px ${font}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const fit = Math.min(1, (width * 0.94) / ctx.measureText(text).width);
  ctx.font = `800 ${size * fit}px ${font}`;
  ctx.fillText(text, width / 2, height / 2);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export async function createStall(holder) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = THREE.NeutralToneMapping;
  holder.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

  const sky = new THREE.HemisphereLight(0xffffff, 0xb9bfc2, 2.1);
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(7, 12, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 6;
  sun.shadow.normalBias = 0.05;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 });
  scene.add(sky, sun);

  const white = paint(0xffffff);
  const orange = paint(ORANGE, { side: THREE.DoubleSide });
  const ink = paint(INK);
  const carpet = paint(0x7b8286, { roughness: 1 });
  const lamp = paint(0xffffff, { emissive: 0xffe2b8, emissiveIntensity: 0 });

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: 0.2 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Plan: plot outline, metre grid and column marks
  const plan = new THREE.Group();
  const thin = new THREE.MeshBasicMaterial({ color: 0x9aa1a5 });
  const bold = new THREE.MeshBasicMaterial({ color: INK });
  const lineX = [];
  const lineZ = [];
  for (let x = -4; x <= 4; x += 1) lineZ.push(new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.004, 6), thin).translateX(x));
  for (let z = -2; z <= 2; z += 1) lineX.push(new THREE.Mesh(new THREE.BoxGeometry(9, 0.004, 0.015), thin).translateZ(z));
  for (const z of [-3, 3]) lineX.push(new THREE.Mesh(new THREE.BoxGeometry(9.05, 0.01, 0.06), bold).translateZ(z));
  for (const x of [-4.5, 4.5]) lineZ.push(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.01, 6.05), bold).translateX(x));
  const canopyMark = new THREE.Mesh(new THREE.RingGeometry(2.06, 2.12, 64), new THREE.MeshBasicMaterial({ color: ORANGE }));
  canopyMark.rotation.x = -Math.PI / 2;
  canopyMark.position.set(-1.3, 0.02, 0.5);
  plan.add(...lineX, ...lineZ, canopyMark);
  scene.add(plan);

  // Structure
  const platform = box(9, 0.14, 6, carpet, 0, 0, 0);
  const edge = box(9.1, 0.1, 6.1, orange, 0, 0, 0);
  const columns = [[-2.7, 1.9], [0.1, 1.9], [-2.7, -0.9], [0.1, -0.9]].flatMap(([x, z]) => {
    const column = box(0.5, 2.9, 0.5, white, x, 0.14, z);
    const niche = box(0.34, 2.3, 0.02, orange, x, 0.4, z + 0.255);
    return [column, niche];
  });
  const backWall = box(8.6, 3.1, 0.2, white, 0, 0.14, -2.8);
  const panel = box(2.6, 2.7, 0.06, orange, 2.6, 0.3, -2.67);
  const walls = [backWall, panel];
  scene.add(platform, edge, ...columns, ...walls);

  // Shape
  const canopy = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 0.95, 72, 1, true), paint(0xffffff, { side: THREE.DoubleSide }));
  const band = new THREE.Mesh(new THREE.CylinderGeometry(2.115, 2.115, 0.14, 72, 1, true), orange);
  band.position.y = -0.42;
  const font = getComputedStyle(holder).fontFamily;
  await document.fonts.load(`800 90px ${font}`).catch(() => {});
  const lettering = (text) => textTexture(text, { color: "#07080a", size: 190, width: 1536, height: 266, font });
  const sign = new THREE.Mesh(
    new THREE.CylinderGeometry(2.125, 2.125, 0.7, 48, 1, true, -0.95, 1.9),
    new THREE.MeshBasicMaterial({ map: lettering(PLACEHOLDER), transparent: true }),
  );
  sign.rotation.y = 0.5;
  ring.castShadow = ring.receiveShadow = true;
  canopy.add(ring, band, sign);
  canopy.position.set(-1.3, 3.5, 0.5);
  const rightFin = fin(white, orange, 1);
  rightFin.position.set(3.95, 0.14, 2.9);
  const leftFin = fin(white, orange, 0.82);
  leftFin.position.set(-4.4, 0.14, 2.6);
  scene.add(canopy, rightFin, leftFin);

  // Fit-out
  const counter = new THREE.Group();
  counter.add(box(1.5, 0.95, 0.6, orange, 0, 0, 0), box(1.66, 0.09, 0.74, white, 0, 0.95, 0));
  counter.position.set(1.9, 0.14, 2.1);
  counter.rotation.y = 0.12;
  const shelves = [];
  for (let col = 0; col < 3; col += 1) {
    for (let row = 0; row < 3; row += 1) {
      const niche = box(0.72, 0.62, 0.05, (col + row) % 2 ? carpet : orange, -3.4 + col * 0.95, 0.55 + row * 0.85, -2.68);
      const shelfLamp = box(0.72, 0.03, 0.2, lamp, -3.4 + col * 0.95, 1.17 + row * 0.85, -2.6);
      shelves.push(niche, shelfLamp);
    }
  }
  const seating = [];
  const table = new THREE.Group();
  table.add(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.05, 40), white).translateY(0.75), new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.75, 12), ink).translateY(0.37));
  table.position.set(-1.3, 0.14, 0.4);
  seating.push(table);
  for (const angle of [0.4, 2.3, 4.3]) {
    const stool = new THREE.Group();
    stool.add(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.1, 28), ink).translateY(0.5), new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 10), white).translateY(0.25));
    stool.position.set(-1.3 + Math.cos(angle) * 0.95, 0.14, 0.4 + Math.sin(angle) * 0.95);
    seating.push(stool);
  }
  for (const group of seating) group.traverse((part) => { part.castShadow = true; });
  const fitOut = [counter, ...shelves, ...seating];
  scene.add(...fitOut);

  // Lights
  const strip = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.03, 10, 80), lamp);
  strip.rotation.x = Math.PI / 2;
  strip.position.set(-1.3, 3.05, 0.5);
  scene.add(strip);
  const glow = [[-1.3, 2.7, 0.5], [2.6, 2.9, -1.6], [-2.4, 2.4, -1.7]].map(([x, y, z]) => {
    const light = new THREE.PointLight(0xffd9a6, 0, 9, 1.6);
    light.position.set(x, y, z);
    scene.add(light);
    return light;
  });

  // One timeline, five units long: one per step in the copy.
  const eye = { angle: -0.02, tilt: 1.5, distance: 17, height: 0 };
  const drop = { y: 5, ease: "power2.out" };
  const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut" } });
  tl.from(lineX.map((l) => l.scale), { x: 0.001, duration: 0.6, stagger: 0.03 }, 0)
    .from(lineZ.map((l) => l.scale), { z: 0.001, duration: 0.6, stagger: 0.03 }, 0.15)
    .from(canopyMark.scale, { x: 0.001, y: 0.001, duration: 0.3 }, 0.65)
    .to(eye, { angle: 0.35, tilt: 0.75, distance: 18, height: 0.8, duration: 1.2 }, 0.8)
    .from([edge.scale, platform.scale], { y: 0.001, duration: 0.35, stagger: 0.1 }, 1)
    .from(columns.map((c) => c.scale), { y: 0.001, duration: 0.4, stagger: 0.04 }, 1.25)
    .from(walls.map((w) => w.scale), { y: 0.001, duration: 0.45, stagger: 0.12 }, 1.4)
    .to(eye, { angle: 0.75, tilt: 0.36, distance: 18, height: 1.5, duration: 1.3 }, 2)
    .from(rightFin.rotation, { z: -Math.PI / 2, duration: 0.6 }, 2.05)
    .from(leftFin.rotation, { z: Math.PI / 2, duration: 0.6 }, 2.2)
    .from(canopy.position, { ...drop, y: 9, duration: 0.6 }, 2.35)
    .to(eye, { angle: 0.5, tilt: 0.2, distance: 18.5, height: 1.8, duration: 1.8 }, 3.2)
    .from(fitOut.map((f) => f.scale), { x: 0.001, y: 0.001, z: 0.001, duration: 0.35, stagger: 0.025, ease: "back.out(1.4)" }, 3.05)
    .to(lamp, { emissiveIntensity: 2.2, duration: 0.3 }, 4.1)
    .to(glow, { intensity: 16, duration: 0.4, stagger: 0.12 }, 4.1)
    .to(sky, { intensity: 1.35, duration: 0.5 }, 4.1)
    .to({}, { duration: 0.1 }, 4.9);

  // Parts still flat on the floor would z-fight, so hide them until they start to grow.
  const growing = [platform, edge, ...columns, ...walls, ...fitOut];
  const late = [[rightFin, 2.05], [leftFin, 2.2], [canopy, 2.35], [strip, 2.95]];

  function render() {
    for (const part of growing) part.visible = part.scale.y > 0.01;
    for (const [part, at] of late) part.visible = tl.time() > at;
    const narrow = camera.aspect < 1.15 ? 1.15 / camera.aspect : 1;
    const reach = eye.distance * Math.min(narrow, 1.7);
    camera.position.set(
      Math.sin(eye.angle) * Math.cos(eye.tilt) * reach,
      eye.height + Math.sin(eye.tilt) * reach,
      Math.cos(eye.angle) * Math.cos(eye.tilt) * reach,
    );
    camera.lookAt(0, eye.height, 0);
    renderer.render(scene, camera);
  }

  const resize = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = holder;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    render();
  });
  resize.observe(holder);

  return {
    setBrand(brand) {
      sign.material.map.dispose();
      sign.material.map = lettering(signText(brand));
      orange.color.set(brand.color);
      canopyMark.material.color.set(brand.color);
      render();
    },
    setProgress(progress) {
      tl.progress(progress);
      render();
    },
    dispose() {
      resize.disconnect();
      tl.kill();
      scene.traverse((part) => {
        part.geometry?.dispose();
        part.material?.map?.dispose();
        part.material?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
