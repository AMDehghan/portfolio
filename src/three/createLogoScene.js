import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { AMD_ASPECT, AMD_PIECES } from './amdLogoShapes.js';

// تنظیمات ظاهر و حرکت لوگوی سه‌بعدی هیرو
const LOOK = {
  height: 2, // ارتفاع لوگو در صحنه (واحد سه‌بعدی)
  depth: 0.28, // ضخامت لوگو
  spinSpeed: 0.28, // سرعت چرخش پایه
  pointerYaw: 0.9, // اثر ماوس روی جهت/چرخش
  pointerPitch: 0.35, // اثر ماوس روی کج‌شدن
  silver: '#cfd3d8',
  gold: '#d9a73c',
};

/**
 * لوگوی سه‌بعدی AMD. روی تصویر اصلی لوگو سوار است (جلوی لوگو دقیقاً همان عکس است) و ضخامت فلزی دارد.
 * خروجی: { dispose }. lite: موبایل/دستگاه ضعیف؛ reduced: کاهش حرکت (فقط یک فریم ثابت).
 */
export function createLogoScene(canvas, { textureUrl, lite = false, reduced = false } = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !lite,
    alpha: true,
    stencil: false,
    powerPreference: lite ? 'default' : 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.NoToneMapping; // رنگ‌های لوگو همان رنگ عکس اصلی بمانند

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envTex = pmrem.fromScene(room, 0.04).texture;
  if (room.dispose) room.dispose();
  pmrem.dispose();
  scene.environment = envTex;
  scene.environmentIntensity = 0.7;

  const key = new THREE.DirectionalLight(0xfff1d6, 1.1);
  key.position.set(3, 4, 6);
  scene.add(key);
  const rim = new THREE.PointLight(0xd9a73c, 14, 30, 2);
  rim.position.set(-4, 1, 3);
  scene.add(rim);

  const texture = new THREE.TextureLoader().load(textureUrl, () => {
    if (reduced) renderFrame();
  });
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  // بافت لوگو روی جلوی شکل سه‌بعدی (شکل از مسیرهای واقعی لوگو)
  const faceMat = new THREE.MeshStandardMaterial({
    color: 0x3a3a3a,
    map: texture,
    emissive: 0xffffff,
    emissiveMap: texture,
    emissiveIntensity: 1,
    metalness: 0.2,
    roughness: 0.4,
  });
  const sideMats = {
    silver: new THREE.MeshStandardMaterial({ color: LOOK.silver, metalness: 1, roughness: 0.26 }),
    gold: new THREE.MeshStandardMaterial({ color: LOOK.gold, metalness: 1, roughness: 0.28 }),
  };

  const logo = new THREE.Group();
  const scale = LOOK.height;
  const logoW = AMD_ASPECT * scale;
  const logoH = scale;
  const offsetX = logoW / 2;
  const offsetY = logoH / 2;
  const geometries = [];
  AMD_PIECES.forEach((piece) => {
    const shape = new THREE.Shape(piece.outer.map(([x, y]) => new THREE.Vector2(x * scale - offsetX, y * scale - offsetY)));
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: LOOK.depth,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.01,
      bevelOffset: 0,
      bevelSegments: lite ? 1 : 2,
      curveSegments: 24,
    });
    geometry.translate(0, 0, -LOOK.depth / 2);
    const position = geometry.attributes.position;
    const uv = geometry.attributes.uv;
    for (let i = 0; i < position.count; i++) {
      uv.setXY(i, (position.getX(i) + offsetX) / (offsetX * 2), (position.getY(i) + offsetY) / (offsetY * 2));
    }
    uv.needsUpdate = true;
    geometries.push(geometry);
    logo.add(new THREE.Mesh(geometry, [faceMat, sideMats[piece.tone] || sideMats.silver]));
  });
    scene.add(logo);

  let width = 0;
  let height = 0;
  function resize() {
    const nextWidth = canvas.clientWidth;
    const nextHeight = canvas.clientHeight;
    if (!nextWidth || !nextHeight || (nextWidth === width && nextHeight === height)) return;
    width = nextWidth;
    height = nextHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
    const needHalfWidth = (logoW / 2) * 1.1;
    const needHalfHeight = (logoH / 2) * 1.6;
    camera.position.z = Math.max(needHalfWidth / (Math.tan(halfFov) * camera.aspect), needHalfHeight / Math.tan(halfFov));
    camera.updateProjectionMatrix();
    if (reduced) renderFrame();
  }

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (event) => {
    pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
  };

  const clock = new THREE.Clock();
  let spin = -0.35;
  function renderFrame() {
    const delta = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;
    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;
    if (reduced) {
      logo.rotation.set(0.04, -0.32, 0);
    } else {
      const rect = canvas.getBoundingClientRect();
      const scrollBoost = Math.min(2.2, Math.max(0, -rect.top / Math.max(1, rect.height)) * 2.0);
      const dir = pointer.x < -0.05 ? -1 : 1;
      const influence = 0.45 + Math.min(1.2, Math.abs(pointer.x) * 1.8);
      spin += delta * (LOOK.spinSpeed + scrollBoost) * dir * influence;
      logo.rotation.y = spin + pointer.x * 0.25;
      logo.rotation.x = 0.06 + pointer.y * LOOK.pointerPitch;
      logo.position.y = Math.sin(elapsed * 0.7) * 0.03;
    }
    rim.position.x = -4 + Math.sin(elapsed * 0.5) * 3;
    renderer.render(scene, camera);
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();

  let visible = true;
  let intersectionObserver = null;
  if (!reduced) {
    if (!lite) window.addEventListener('pointermove', onMove, { passive: true });
    intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    intersectionObserver.observe(canvas);
    const minDelta = 1000 / (lite ? 30 : 60) - 2;
    let last = 0;
    renderer.setAnimationLoop((timestamp) => {
      if (!visible || document.hidden || timestamp - last < minDelta) return;
      last = timestamp;
      renderFrame();
    });
  } else {
    renderFrame();
  }

  return {
    dispose() {
      renderer.setAnimationLoop(null);
      resizeObserver.disconnect();
      if (intersectionObserver) intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onMove);
      geometries.forEach((geometry) => geometry.dispose());
      faceMat.dispose();
      Object.values(sideMats).forEach((material) => material.dispose());
      texture.dispose();
      envTex.dispose();
      renderer.dispose();
    },
  };
}
