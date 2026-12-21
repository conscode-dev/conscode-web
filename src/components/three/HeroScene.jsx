import { useEffect, useRef, useState } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Clock,
  Group,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";

/* ---------------------------------------------------------------
   GLSL — Ashima 3D simplex noise (MIT) + particle shaders
---------------------------------------------------------------- */

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

const VERTEX = /* glsl */ `
uniform float uTime;
uniform float uSize;
uniform float uPixelRatio;
uniform float uMorph;
uniform float uPulse;
attribute float aRandom;
varying vec3 vColor;
varying float vAlpha;
${NOISE}
void main(){
  vec3 p = position;
  float disp = 0.0;
  if (uMorph > 0.5) {
    float n  = snoise(p * 1.25 + vec3(uTime * 0.16));
    float n2 = snoise(p * 3.2  - vec3(uTime * 0.22));
    disp = n * (0.2 + uPulse * 0.12) + n2 * 0.05;
    p = normalize(p) * (1.0 + disp);
  }
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (0.55 + aRandom * 0.9) * uPixelRatio * (1.0 / -mv.z);

  vec3 blue   = vec3(0.24, 0.52, 0.98);
  vec3 cyan   = vec3(0.16, 0.86, 0.96);
  vec3 violet = vec3(0.58, 0.38, 0.98);
  vec3 col = mix(violet, blue, smoothstep(-1.2, 1.0, p.y));
  col = mix(col, cyan, smoothstep(0.02, 0.28, disp));
  vColor = col;

  float twinkle = 0.65 + 0.35 * sin(uTime * 1.8 + aRandom * 6.2831);
  vAlpha = (uMorph > 0.5 ? 0.35 + 0.65 * smoothstep(-0.15, 0.3, disp) : 0.55) * twinkle;
}
`;

const FRAGMENT = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = pow(smoothstep(0.5, 0.0, d), 1.7);
  gl_FragColor = vec4(vColor, a * vAlpha);
}
`;

/* ---------------------------------------------------------------
   Geometry builders
---------------------------------------------------------------- */

const fibonacciSphere = (count) => {
  const positions = new Float32Array(count * 3);
  const randoms = new Float32Array(count);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    positions.set([Math.cos(theta) * r, y, Math.sin(theta) * r], i * 3);
    randoms[i] = Math.random();
  }
  return { positions, randoms };
};

const ring = (count, inner, outer) => {
  const positions = new Float32Array(count * 3);
  const randoms = new Float32Array(count);
  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const radius = inner + Math.pow(Math.random(), 1.6) * (outer - inner);
    positions.set([Math.cos(angle) * radius, (Math.random() - 0.5) * 0.06, Math.sin(angle) * radius], i * 3);
    randoms[i] = Math.random();
  }
  return { positions, randoms };
};

const dust = (count, spread) => {
  const positions = new Float32Array(count * 3);
  const randoms = new Float32Array(count);
  for (let i = 0; i < count; i += 1) {
    positions.set(
      [(Math.random() - 0.5) * spread, (Math.random() - 0.5) * spread * 0.6, (Math.random() - 0.5) * spread * 0.5 - 1],
      i * 3
    );
    randoms[i] = Math.random();
  }
  return { positions, randoms };
};

/* ---------------------------------------------------------------
   Scene (vanilla Three.js with named imports so it tree-shakes)
---------------------------------------------------------------- */

const makeLayer = (data, size, morph, pixelRatio) => {
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(data.positions, 3));
  geometry.setAttribute("aRandom", new BufferAttribute(data.randoms, 1));
  const uniforms = {
    uTime: { value: 0 },
    uSize: { value: size },
    uPixelRatio: { value: pixelRatio },
    uMorph: { value: morph ? 1 : 0 },
    uPulse: { value: 0 },
  };
  const material = new ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  return { points: new Points(geometry, material), uniforms, geometry, material };
};

const getDensity = () => {
  const small = window.innerWidth < 768;
  const lowEnd = (navigator.hardwareConcurrency || 8) <= 4;
  if (small || lowEnd) return { sphere: 3200, ring: 1400, dust: 260 };
  return { sphere: 9000, ring: 3600, dust: 600 };
};

const HeroScene = ({ fallback = null }) => {
  const mount = useRef(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = mount.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      setFailed(true);
      return undefined;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.pointerEvents = "none";
    container.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 5.2;

    const density = getDensity();
    const layers = [
      makeLayer(fibonacciSphere(density.sphere), 30, true, pixelRatio),
      makeLayer(ring(density.ring, 1.55, 2.3), 20, false, pixelRatio),
      makeLayer(ring(Math.round(density.ring * 0.4), 2.5, 2.7), 16, false, pixelRatio),
      makeLayer(dust(density.dust, 14), 18, false, pixelRatio),
    ];
    const [sphere, orbit, orbit2, field] = layers;

    const orb = new Group();
    const tilt = new Group();
    tilt.rotation.set(0.42, 0, 0.18);
    const ringA = new Group();
    const ringB = new Group();
    ringA.add(orbit.points);
    ringB.add(orbit2.points);
    tilt.add(ringA, ringB);
    orb.add(sphere.points, tilt);
    scene.add(orb, field.points);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = container;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const pointer = { x: 0, y: 0, energy: 0 };
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointer.energy = Math.min(1, pointer.energy + Math.hypot(nx - pointer.x, ny - pointer.y) * 2);
      pointer.x = nx;
      pointer.y = ny;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const clock = new Clock();
    let frame = 0;
    let running = false;

    const render = () => {
      frame = window.requestAnimationFrame(render);
      const delta = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      pointer.energy *= 0.94;

      layers.forEach(({ uniforms }) => {
        uniforms.uTime.value = t;
        uniforms.uPulse.value += (pointer.energy - uniforms.uPulse.value) * 0.08;
      });

      orb.rotation.y += delta * 0.07;
      orb.rotation.x += (pointer.y * 0.35 - orb.rotation.x) * 0.04;
      orb.rotation.z += (-pointer.x * 0.2 - orb.rotation.z) * 0.04;
      ringA.rotation.y -= delta * 0.12;
      ringB.rotation.y += delta * 0.05;

      renderer.render(scene, camera);
    };

    const start = () => {
      if (running) return;
      running = true;
      clock.getDelta();
      render();
    };
    const stop = () => {
      running = false;
      window.cancelAnimationFrame(frame);
    };

    // Only spend GPU time while the hero is on screen and the tab is visible.
    let onScreen = true;
    const sync = () => (onScreen && !document.hidden ? start() : stop());
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    visibility.observe(container);
    document.addEventListener("visibilitychange", sync);

    start();
    setReady(true);

    return () => {
      stop();
      visibility.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onMove);
      layers.forEach(({ geometry, material }) => {
        geometry.dispose();
        material.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  if (failed) return fallback;

  return (
    <div
      ref={mount}
      className={`absolute inset-0 transition-opacity duration-[1600ms] ${ready ? "opacity-100" : "opacity-0"}`}
      aria-hidden="true"
    />
  );
};

export default HeroScene;
