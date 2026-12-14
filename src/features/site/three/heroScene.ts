import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

type LogoPaths = { width: number; height: number; solid: string; lime: string };

const VOLT = 0xbaf000;
const STREAKS = 90;

/** Petit studio photo virtuel : les reflets du verre viennent de ces panneaux lumineux. */
function createEnvironment(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  const panel = (w: number, h: number, position: [number, number, number], color: number, power: number) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    mesh.position.set(...position);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  panel(7, 1.6, [0, 7, 3], 0xffffff, 9);
  panel(0.7, 8, [-8, 3, 1], 0xffffff, 6);
  panel(1, 7, [7, 2, 3], 0xeaffc0, 6);
  panel(6, 3, [2, -5, 4], 0xc1ff00, 4);
  panel(5, 5, [-5, -3, -5], 0xc1ff00, 4);
  panel(5, 3, [-5, 5, 7], 0xdfe8d0, 0.5);
  const generator = new THREE.PMREMGenerator(renderer);
  const target = generator.fromScene(room, 0.015);
  generator.dispose();
  return target;
}

function parseShapes(d: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="${d}"/></svg>`;
  return new SVGLoader().parse(svg).paths.flatMap((path) => SVGLoader.createShapes(path));
}

export function createHeroScene(canvas: HTMLCanvasElement, logo: LogoPaths, options: { still?: boolean } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.NeutralToneMapping;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000000);
  const environment = createEnvironment(renderer);
  scene.environment = environment.texture;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  const neon = (power: number) => new THREE.MeshBasicMaterial({ color: new THREE.Color(VOLT).multiplyScalar(power) });

  // Logo : silhouette en verre noir, contour néon derrière, détails verts devant.
  const unit = 4.4 / logo.width;
  const extrude = (shapes: THREE.Shape[], depth: number, bevel: number, material: THREE.Material, z: number) => {
    const geometry = new THREE.ExtrudeGeometry(shapes, {
      depth,
      bevelEnabled: bevel > 0,
      bevelSize: bevel,
      bevelThickness: bevel,
      bevelSegments: 6,
      curveSegments: 24,
    });
    geometry.translate(-logo.width / 2, -logo.height / 2, -depth / 2);
    // Rotation plutôt que miroir : l'axe Y du SVG est inversé, les normales restent justes.
    geometry.rotateX(Math.PI);
    geometry.scale(unit, unit, unit);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.z = z;
    return mesh;
  };

  const solids = parseShapes(logo.solid);
  const limes = parseShapes(logo.lime);
  const letters = solids.flatMap((shape) => shape.holes.map((hole) => new THREE.Shape(hole.getPoints(24))));
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x14180f,
    metalness: 0.75,
    roughness: 0.18,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.5,
  });

  const car = new THREE.Group();
  car.add(extrude(solids, 120, 9, glass, 0));
  car.add(extrude(solids, 10, 17, neon(1.15), 0.17));
  if (letters.length) {
    const white = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(0.84) });
    car.add(extrude(letters, 60, 0, white, 0.1));
  }
  car.add(extrude(limes, 30, 2, neon(1.5), 0.27));
  scene.add(car);

  const ringMaterial = neon(1.4);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.035, 20, 200), ringMaterial);
  ring.position.z = -1.1;
  scene.add(ring);
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.008, 12, 200), neon(0.7));
  outerRing.position.z = -1.5;
  scene.add(outerRing);

  // Traînées de vitesse : le logo avance vers la gauche, la lumière file vers la droite.
  const streakGeometry = new THREE.CapsuleGeometry(0.006, 1, 4, 6);
  streakGeometry.rotateZ(Math.PI / 2);
  const streaks = new THREE.InstancedMesh(streakGeometry, neon(1.2), STREAKS);
  streaks.frustumCulled = false;
  const streakData = Array.from({ length: STREAKS }, () => ({
    x: (Math.random() - 0.5) * 18,
    y: (Math.random() - 0.5) * 5,
    z: -4 + Math.random() * 5,
    length: 0.02 + Math.random() ** 3 * 0.9,
    speed: 1 + Math.random() * 5,
  }));
  scene.add(streaks);

  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(-3, 5, 6);
  const glow = new THREE.PointLight(0xc1ff00, 30);
  glow.position.set(2.5, -2, 2.5);
  scene.add(key, glow);

  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, target);
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.3, 0.55, 0.88);
  const output = new OutputPass();
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(bloom);
  composer.addPass(output);

  let pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
  const resize = () => {
    const width = canvas.clientWidth || 1;
    const height = canvas.clientHeight || 1;
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    composer.setPixelRatio(pixelRatio);
    composer.setSize(width, height);
    camera.aspect = width / height;
    // Garde le logo entier en portrait comme en paysage.
    camera.position.z = Math.max(9.6, 10.2 / camera.aspect);
    // Laisse la place au menu fixe au-dessus du logo.
    camera.position.y = camera.aspect > 1 ? 0.3 : 0.1;
    camera.updateProjectionMatrix();
  };

  const pointer = { x: 0, y: 0 };
  const handlePointer = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  };

  const matrix = new THREE.Matrix4();
  const draw = (time: number, delta: number) => {
    const intro = options.still ? 1 : 1 - Math.pow(1 - Math.min(time / 1.5, 1), 4);
    const scroll = options.still ? 0 : Math.min(window.scrollY / window.innerHeight, 1);
    const ease = 1 - Math.exp(-delta * 4);

    const turn = -0.34 + Math.sin(time * 0.6) * 0.1 + pointer.x * 0.4 + scroll * 1.1;
    car.rotation.y += (turn + (1 - intro) * 3.4 - car.rotation.y) * (options.still || intro < 1 ? 1 : ease);
    car.rotation.x += (0.1 + pointer.y * 0.2 - car.rotation.x) * (options.still ? 1 : ease);
    car.rotation.z = Math.sin(time * 0.8) * 0.02;
    car.position.y = Math.sin(time * 1.1) * 0.06;
    car.scale.setScalar(0.6 + intro * 0.4);

    ring.scale.setScalar(0.4 + intro * 0.6 + scroll * 0.5);
    ringMaterial.color.set(VOLT).multiplyScalar(intro * (1.35 + Math.sin(time * 2.2) * 0.12));
    outerRing.scale.setScalar(0.2 + intro * 0.8 + scroll * 0.9);

    streakData.forEach((streak, index) => {
      streak.x += streak.speed * delta;
      if (streak.x > 9) streak.x = -9;
      matrix.makeScale(streak.length * (1 + scroll * 2), 1, 1).setPosition(streak.x, streak.y, streak.z);
      streaks.setMatrixAt(index, matrix);
    });
    streaks.instanceMatrix.needsUpdate = true;
    composer.render();
  };

  resize();
  const resizeObserver = new ResizeObserver(() => {
    resize();
    if (options.still) draw(0, 0);
  });
  resizeObserver.observe(canvas);

  const start = performance.now();
  let previous = start;
  let frame = 0;
  let frames = 0;
  let visible = true;

  const loop = (now: number) => {
    const delta = (now - previous) / 1000;
    previous = now;
    draw((now - start) / 1000, Math.min(delta, 0.05));
    // Sur une machine lente, on baisse la définition plutôt que la fluidité.
    frames += 1;
    if (frames === 50 && (now - start) / frames > 28 && pixelRatio > 0.8) {
      pixelRatio = 0.8;
      resize();
    }
    frame = requestAnimationFrame(loop);
  };

  const visibility = new IntersectionObserver(([entry]) => {
    if (options.still || entry.isIntersecting === visible) return;
    visible = entry.isIntersecting;
    cancelAnimationFrame(frame);
    if (visible) {
      previous = performance.now();
      frame = requestAnimationFrame(loop);
    }
  });
  visibility.observe(canvas);

  if (options.still) {
    draw(0, 0);
  } else {
    window.addEventListener("pointermove", handlePointer, { passive: true });
    frame = requestAnimationFrame(loop);
  }

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", handlePointer);
    resizeObserver.disconnect();
    visibility.disconnect();
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
        (object.material as THREE.Material).dispose();
      }
    });
    environment.dispose();
    bloom.dispose();
    output.dispose();
    composer.dispose();
    target.dispose();
    renderer.dispose();
  };
}
