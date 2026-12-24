import { useEffect, useRef } from "react";
import * as THREE from "three";

// Five forms built from the same points. Each section picks one with data-shape.
function makeShapes(n) {
  const s = Array.from({ length: 5 }, () => new Float32Array(n * 3));
  const r = () => Math.random() - 0.5;
  for (let i = 0; i < n; i++) {
    const u = i / n;
    // 0: torus knot
    const a = u * Math.PI * 4;
    const k = 1.25 + 0.55 * Math.cos(1.5 * a);
    s[0].set([k * Math.cos(a) + r() * 0.34, k * Math.sin(a) + r() * 0.34, 0.6 * Math.sin(1.5 * a) + r() * 0.34], i * 3);
    // 1: three stacked layers (front end, back end, data)
    s[1].set([r() * 3, ((i % 3) - 1) * 0.95 + r() * 0.05, r() * 3], i * 3);
    // 2: double helix
    const h = u * Math.PI * 9 + (i % 2) * Math.PI;
    s[2].set([Math.cos(h) * 0.85 + r() * 0.16, u * 4.6 - 2.3, Math.sin(h) * 0.85 + r() * 0.16], i * 3);
    // 3: wave floor
    const x = r() * 9, z = r() * 6;
    s[3].set([x, Math.sin(x * 1.3) * Math.cos(z * 1.1) * 0.45 - 1.2, z], i * 3);
    // 4: sphere
    const y = 1 - 2 * (i + 0.5) / n, rad = Math.sqrt(1 - y * y), g = i * 2.39996;
    s[4].set([Math.cos(g) * rad * 1.75, y * 1.75, Math.sin(g) * rad * 1.75], i * 3);
  }
  return s;
}

const vertex = `
  attribute vec3 p1; attribute vec3 p2; attribute vec3 p3; attribute vec3 p4;
  attribute float seed;
  uniform float uShape, uTime, uSize;
  varying float vMix; varying float vDepth;
  float w(float i) { return max(0.0, 1.0 - abs(uShape - i)); }
  void main() {
    vec3 p = position * w(0.0) + p1 * w(1.0) + p2 * w(2.0) + p3 * w(3.0) + p4 * w(4.0);
    float burst = sin(fract(uShape) * 3.14159);
    p += normalize(p + 0.001) * burst * seed * 0.55;
    p += 0.025 * vec3(sin(uTime + seed * 40.0), cos(uTime * 0.8 + seed * 60.0), sin(uTime * 0.6 + seed * 20.0));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.5 + seed) / -mv.z;
    vMix = clamp(p.y * 0.3 + 0.5, 0.0, 1.0);
    vDepth = smoothstep(10.0, 4.0, -mv.z);
  }`;

const fragment = `
  uniform float uAlpha;
  varying float vMix; varying float vDepth;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    vec3 c = mix(vec3(0.55, 0.45, 1.0), vec3(0.50, 0.90, 0.95), vMix);
    gl_FragColor = vec4(c, smoothstep(0.5, 0.0, d) * uAlpha * (0.35 + 0.65 * vDepth));
  }`;

export default function Scene() {
  const host = useRef(null);

  useEffect(() => {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // no WebGL: the page still reads fine without the 3D layer
    }
    const el = host.current;
    el.appendChild(renderer.domElement);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = innerWidth < 700 ? 7000 : 16000;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50);
    camera.position.z = 7;

    const shapes = makeShapes(count);
    const geo = new THREE.BufferGeometry();
    ["position", "p1", "p2", "p3", "p4"].forEach((name, i) => geo.setAttribute(name, new THREE.BufferAttribute(shapes[i], 3)));
    geo.setAttribute("seed", new THREE.BufferAttribute(Float32Array.from({ length: count }, Math.random), 1));
    const uniforms = { uShape: { value: 0 }, uTime: { value: 0 }, uSize: { value: 20 }, uAlpha: { value: 0.9 } };
    const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: fragment, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    scene.add(points);

    // Solid glowing core + orbit rings + skill orbs inside the particle morph,
    // so the hero reads as true 3D geometry, not only points.
    const core = new THREE.Group();
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.72, 0.22, 180, 24),
      new THREE.MeshStandardMaterial({ color: 0x2dd4bf, emissive: 0x0d9488, emissiveIntensity: 0.55, metalness: 0.65, roughness: 0.25, wireframe: true, transparent: true, opacity: 0.55 })
    );
    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.35, 1),
      new THREE.MeshBasicMaterial({ color: 0x8c78ff, wireframe: true, transparent: true, opacity: 0.22 })
    );
    core.add(knot, shell);
    const rings = [];
    [[1.75, 0x22d3ee], [2.05, 0xa3e635], [2.35, 0x8c78ff]].forEach(([r, c], i) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.012, 8, 140),
        new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.5 })
      );
      ring.rotation.set(Math.PI / 2.4 + i * 0.45, i * 0.7, 0);
      rings.push(ring); core.add(ring);
    });
    const orbs = [];
    [0x2dd4bf,0x22d3ee,0xa3e635,0x8c78ff,0x80e6f2,0x2dd4bf,0xa3e635,0x22d3ee].forEach((c, i) => {
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 20, 20),
        new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.9, roughness: 0.3 })
      );
      orb.userData = { a: (i / 8) * Math.PI * 2, r: 1.9 + (i % 3) * 0.28, s: 0.35 + (i % 4) * 0.09 };
      orbs.push(orb); core.add(orb);
    });
    scene.add(new THREE.AmbientLight(0x8899ff, 0.7));
    const key = new THREE.PointLight(0x2dd4bf, 60); key.position.set(4, 3, 5); scene.add(key);
    const fill = new THREE.PointLight(0x8c78ff, 40); fill.position.set(-5, -2, 4); scene.add(fill);
    scene.add(core);

    let narrow = false;
    const resize = () => {
      narrow = innerWidth < 900;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(el.clientWidth, el.clientHeight);
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      uniforms.uSize.value = el.clientHeight * renderer.getPixelRatio() * 0.028;
    };
    resize();

    const mouse = { x: 0, y: 0 };
    const onMove = (e) => {
      mouse.x = e.clientX / innerWidth - 0.5;
      mouse.y = e.clientY / innerHeight - 0.5;
    };

    // Which form, and where on screen, for the current scroll position
    const target = () => {
      const stops = [...document.querySelectorAll("[data-shape]")].map((s) => ({
        top: s.getBoundingClientRect().top,
        shape: +s.dataset.shape,
        x: +s.dataset.x,
      }));
      let prev = stops[0];
      for (const next of stops.slice(1)) {
        const t = 1 - next.top / innerHeight; // 0 when the section enters, 1 at the top
        if (t <= 0) break;
        const m = Math.min(1, t);
        prev = { shape: prev.shape + (next.shape - prev.shape) * m, x: prev.x + (next.x - prev.x) * m };
      }
      return prev;
    };

    let shape = 0, x = 2, frame;
    const clock = new THREE.Clock();
    const tick = () => {
      const t = still ? 0 : clock.getElapsedTime();
      const goal = target();
      const ease = still ? 1 : 0.07;
      shape += (goal.shape - shape) * ease;
      x += ((narrow ? 0 : goal.x) - x) * ease;
      uniforms.uShape.value = shape;
      uniforms.uTime.value = t;
      uniforms.uAlpha.value = narrow ? 0.3 : 0.9;
      points.position.set(x, narrow ? 0.6 : 0, 0);
      points.scale.setScalar(narrow ? 0.7 : 1);
      // the wave floor should not spin like the other forms
      const flat = Math.max(0, 1 - Math.abs(shape - 3));
      points.rotation.y = (Math.sin(t * 0.15) * 0.6 + shape * 0.9) * (1 - flat) + mouse.x * 0.35;
      points.rotation.x = 0.25 + mouse.y * 0.25;
      core.position.copy(points.position);
      core.scale.setScalar((narrow ? 0.55 : 0.85) * (1 - flat * 0.65));
      knot.rotation.set(t * 0.25, t * 0.35, 0);
      shell.rotation.set(-t * 0.12, t * 0.18, 0);
      rings.forEach((r, i) => { r.rotation.z = t * (0.12 + i * 0.06); });
      orbs.forEach((o) => {
        const a = o.userData.a + t * o.userData.s;
        o.position.set(Math.cos(a) * o.userData.r, Math.sin(a * 1.7) * 0.55, Math.sin(a) * o.userData.r * 0.55);
      });
      core.rotation.y = mouse.x * 0.6;
      core.rotation.x = mouse.y * 0.4;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(tick);
    };
    tick();

    addEventListener("resize", resize);
    if (!still) addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="scene" aria-hidden="true" />;
}
