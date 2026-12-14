import {
  BufferGeometry,
  EllipseCurve,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineLoop,
  LineSegments,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  Vector3,
  WebGLRenderer,
  WireframeGeometry,
} from 'three';

export function createOrbitalRenderer(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  onSettled: () => void,
) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  const pixelRatioLimit = navigator.hardwareConcurrency <= 6 ? 1 : 1.5;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, pixelRatioLimit));

  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 50);
  camera.position.z = 9.5;
  const sculpture = new Group();
  scene.add(sculpture);

  const amber = new LineBasicMaterial({ color: 0xe1993a, transparent: true, opacity: 0.42 });
  const orbitGeometry = new BufferGeometry().setFromPoints(
    new EllipseCurve(0, 0, 2.42, 2.42).getPoints(100),
  );
  const rings = [0, 1, 2].map((index) => {
    const ring = new LineLoop(orbitGeometry, amber);
    ring.rotation.set(0.8 + index * 0.42, index * 0.32, index * 1.12);
    sculpture.add(ring);
    return ring;
  });

  const solid = new IcosahedronGeometry(1.8, 0);
  const wire = new WireframeGeometry(solid);
  solid.dispose();
  const core = new LineSegments(wire, amber);
  sculpture.add(core);

  const satellites = new Group();
  [
    [-2.35, 1.23, 0.3],
    [2.3, -1.1, 0.25],
    [1.55, 2.02, -0.5],
  ].forEach(([x, y, z], index) => {
    const satellite = new LineSegments(wire, amber);
    satellite.scale.setScalar(0.09 + index * 0.013);
    satellite.position.set(x, y, z);
    satellites.add(satellite);
  });
  sculpture.add(satellites);

  const points = new BufferGeometry().setFromPoints(
    Array.from({ length: 36 }, (_, index) => {
      const angle = index * 2.39996;
      const radius = 1.85 + (index % 7) * 0.16;
      return new Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        Math.sin(index * 2.4) * 0.85,
      );
    }),
  );
  const pointMaterial = new PointsMaterial({
    color: 0xe9a347,
    size: 0.028,
    transparent: true,
    opacity: 0.75,
  });
  sculpture.add(new Points(points, pointMaterial));

  let frame = 0;
  let elapsed = 0;
  let previous = 0;
  let pointerX = 0;
  let pointerY = 0;
  let contextLost = false;
  let firstFrame = true;
  const parent = canvas.parentElement?.parentElement;

  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  const pointer = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    const bounds = canvas.getBoundingClientRect();
    pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.24;
    pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.24;
  };
  const resetPointer = () => {
    pointerX = 0;
    pointerY = 0;
  };

  const render = (now: number) => {
    elapsed += previous ? Math.min(now - previous, 40) / 1_000 : 0;
    previous = now;
    sculpture.rotation.y += (pointerX - sculpture.rotation.y) * 0.06;
    sculpture.rotation.x += (pointerY - sculpture.rotation.x) * 0.06;
    core.rotation.y = elapsed * 0.19;
    core.rotation.x = elapsed * 0.12;
    satellites.rotation.z = elapsed * 0.08;
    rings.forEach((ring, index) => {
      ring.rotation.y = index * 0.55 + elapsed * (0.12 - index * 0.025);
      ring.rotation.z = index * 1.12 + elapsed * 0.065;
    });
    try {
      renderer.render(scene, camera);
    } catch {
      onContextLost();
      return;
    }
    if (firstFrame) {
      firstFrame = false;
      canvas.classList.add('is-running');
      onSettled();
    }
    frame = requestAnimationFrame(render);
  };

  const setRunning = (running: boolean) => {
    canvas.classList.toggle('is-running', running && !contextLost && !firstFrame);
    if (running && !contextLost) {
      if (!frame) frame = requestAnimationFrame(render);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
    }
  };
  const onContextLost = () => {
    contextLost = true;
    setRunning(false);
    if (firstFrame) onSettled();
  };

  canvas.addEventListener('webglcontextlost', onContextLost);
  parent?.addEventListener('pointermove', pointer, { passive: true });
  parent?.addEventListener('pointerleave', resetPointer);

  return {
    setRunning,
    dispose() {
      setRunning(false);
      observer.disconnect();
      parent?.removeEventListener('pointermove', pointer);
      parent?.removeEventListener('pointerleave', resetPointer);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      [orbitGeometry, wire, points, amber, pointMaterial].forEach((resource) => resource.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
