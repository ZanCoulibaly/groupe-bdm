import { useEffect, useRef, type RefObject } from 'react';
import { cities, type City } from '../data/content';

/**
 * Fond 3D : un globe de points qui se « génère » à l'ouverture, centré sur l'Afrique de l'Ouest.
 * Les arcs relient Bamako aux filiales, succursales, bureaux et projets du Groupe.
 * WebGL pur, sans dépendance. Pause hors écran, rendu statique si l'utilisateur limite les animations.
 *
 * Mode « exploration » (prop `focus`) : le globe vole jusqu'à la ville choisie (index dans `cities`),
 * zoome dessus, met en avant son arc depuis Bamako et y fait partir une onde. Un élément HTML passé
 * dans `marker` est positionné en continu sur la ville (étiquette qui suit la rotation 3D).
 */

// Contours simplifiés (longitude, latitude) servant à éclairer les points « terre ».
const AFRICA: [number, number][] = [
  [-17.5, 14.7], [-16.5, 19.5], [-17.1, 21], [-16, 24], [-13, 27.7], [-9.8, 29.5], [-5.9, 35.8], [-2, 35.1], [3, 36.8],
  [10, 37.2], [11, 33.5], [15, 32.3], [20, 31], [25, 31.6], [32, 31.2], [34.2, 27.8], [35, 24], [37.5, 18], [43.3, 12.5],
  [51.2, 11.8], [51, 10.4], [47, 4.5], [41.5, -1.8], [39.3, -6], [40.5, -10.5], [40.5, -15], [35.5, -23.9], [32.9, -26],
  [31, -29.8], [27, -33.8], [20, -34.8], [18.4, -34], [15, -26.7], [14.5, -22.5], [11.8, -17.2], [13.8, -11], [12.3, -6],
  [9.5, -2], [9.7, 2], [9, 4], [6, 4.3], [3, 6.3], [-2, 4.8], [-7.5, 4.4], [-10.5, 6.5], [-13.2, 8.5], [-15, 11], [-16.8, 12.5],
];
const EUROPE: [number, number][] = [
  [-9.5, 37], [-9, 43], [-1.8, 43.4], [-1.2, 46], [-4.5, 48.5], [-1.5, 49.7], [2, 51], [4, 51.5], [8, 53.8], [9, 57],
  [12, 55.5], [14, 54], [20, 54.5], [28, 56], [30, 50], [30, 46], [28.5, 44], [28, 41], [26, 40.5], [23, 40], [22, 37],
  [19.5, 40], [18.5, 40], [16, 38], [12, 42], [10, 44], [7.5, 43.7], [3, 43.2], [3.2, 41.9], [0.8, 41], [-0.3, 39.5],
  [-2, 36.7], [-5.6, 36], [-7.4, 37.2],
];
const ARABIA: [number, number][] = [
  [34.5, 28], [35, 32], [36, 36], [44, 37], [48, 30], [51, 25], [56, 26], [59.5, 22.5], [52, 16.5], [43.3, 12.7], [39, 21], [35, 27.5],
];
const MADAGASCAR: [number, number][] = [[49.3, -12], [50.5, -15.5], [47, -25], [44, -24.5], [43.5, -21], [44.5, -16], [47.5, -14]];
const LAND = [AFRICA, EUROPE, ARABIA, MADAGASCAR];

function inPoly(lon: number, lat: number, poly: [number, number][]) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

const RAD = Math.PI / 180;
function toXYZ(lat: number, lon: number, r = 1): [number, number, number] {
  return [r * Math.cos(lat * RAD) * Math.sin(lon * RAD), r * Math.sin(lat * RAD), r * Math.cos(lat * RAD) * Math.cos(lon * RAD)];
}

// Couleurs de la charte.
const C = {
  ocean: [0.25, 0.48, 0.72],
  land: [0.49, 0.88, 0.6],
  uemoa: [0.62, 0.95, 0.72],
  hq: [1, 1, 1],
  filiale: [0.17, 0.55, 0.84],
  succursale: [0.62, 0.78, 0.92],
  representation: [0.62, 0.78, 0.92],
  projet: [0.96, 0.77, 0.32],
  arc: [0.49, 0.88, 0.6],
  star: [0.7, 0.82, 0.95],
} as const;

// Kinds : 0 point du globe · 1 ville · 2 arc · 3 étoile · 4 onde (siège)
const STRIDE = 10; // pos(3) color(3) size kind param extra

function buildGeometry() {
  const data: number[] = [];
  const push = (p: number[], col: readonly number[], size: number, kind: number, param: number, extra: number) =>
    data.push(p[0], p[1], p[2], col[0], col[1], col[2], size, kind, param, extra);

  // Globe : sphère de Fibonacci.
  const N = 9000;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    const x = Math.cos(th) * r;
    const z = Math.sin(th) * r;
    const lat = Math.asin(y) / RAD;
    const lon = Math.atan2(x, z) / RAD;
    const land = LAND.some((p) => inPoly(lon, lat, p));
    if (!land && i % 3 !== 0) continue; // océans plus clairsemés
    const uemoa = land && lat > 4 && lat < 16.5 && lon > -17.5 && lon < 4;
    push([x, y, z], uemoa ? C.uemoa : land ? C.land : C.ocean, land ? (uemoa ? 5 : 4) : 2.6, 0, Math.random(), land ? 1 : 0);
  }

  // Villes et arcs depuis Bamako.
  const hq = cities.find((c) => c.status === 'hq') as City;
  const a = toXYZ(hq.lat, hq.lon, 1.0);
  cities.forEach((c, ci) => {
    const col = C[c.status];
    const p = toXYZ(c.lat, c.lon, 1.006);
    push(p, col, c.status === 'hq' ? 14 : 10, 1, ci * 0.7, 0);
    push(toXYZ(c.lat, c.lon, 1.01), c.status === 'hq' ? C.arc : col, 70, 4, ci, c.status === 'hq' ? 1 : 0);
    if (c.status === 'hq') return;
    const b = toXYZ(c.lat, c.lon, 1.0);
    const dot = Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
    const om = Math.acos(dot);
    const steps = 90;
    const lift = 0.04 + om * 0.45;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const k1 = Math.sin((1 - t) * om) / Math.sin(om);
      const k2 = Math.sin(t * om) / Math.sin(om);
      const h = 1 + Math.sin(t * Math.PI) * lift;
      const q = [(a[0] * k1 + b[0] * k2) * h, (a[1] * k1 + b[1] * k2) * h, (a[2] * k1 + b[2] * k2) * h];
      push(q, c.status === 'projet' ? C.projet : C.arc, 3.2, 2, t, ci * 0.137);
    }
  });

  // Étoiles.
  for (let i = 0; i < 700; i++) {
    const u = Math.random() * 2 - 1;
    const th = Math.random() * Math.PI * 2;
    const r = 2.2 + Math.random() * 4;
    const s = Math.sqrt(1 - u * u);
    push([Math.cos(th) * s * r, u * r, Math.sin(th) * s * r], C.star, 1 + Math.random() * 2, 3, Math.random(), 0);
  }
  return new Float32Array(data);
}

const VERT = `
attribute vec3 aPos; attribute vec3 aColor; attribute float aSize; attribute float aKind; attribute float aParam; attribute float aExtra;
uniform float uTime; uniform float uYaw; uniform float uPitch; uniform float uAspect; uniform float uScale; uniform vec2 uOffset; uniform float uDpr;
uniform float uSel; uniform float uSelArc; // ville sélectionnée (-1 : aucune) · arc à mettre en avant (-1 : aucun)
varying vec3 vColor; varying float vAlpha; varying float vKind;
vec3 rot(vec3 p, float yaw, float pitch){
  float cy = cos(yaw), sy = sin(yaw);
  p = vec3(cy*p.x + sy*p.z, p.y, -sy*p.x + cy*p.z);
  float cp = cos(pitch), sp = sin(pitch);
  return vec3(p.x, cp*p.y - sp*p.z, sp*p.y + cp*p.z);
}
void main(){
  bool star = aKind > 2.5 && aKind < 3.5;
  vec3 p = star ? rot(aPos, uYaw*0.25 + uTime*0.01, uPitch*0.3) : rot(aPos, uYaw, uPitch);
  float camZ = 3.4;
  float dist = camZ - p.z;
  float focal = 2.2;
  vec2 xy = p.xy * focal / dist;
  gl_Position = vec4(xy.x * uScale / uAspect + uOffset.x, xy.y * uScale + uOffset.y, 0.0, 1.0);

  // Génération : les points apparaissent progressivement, du centre de l'Afrique de l'Ouest vers l'extérieur.
  float facing = star ? 1.0 : p.z;
  float delay = star ? aParam * 1.5 : (1.0 - facing) * 1.1 + aParam * 0.9;
  float born = smoothstep(delay, delay + 0.8, uTime);
  float alpha = star ? 0.35 + 0.35*sin(uTime*1.5 + aParam*40.0) : mix(0.05, 1.0, smoothstep(-0.25, 0.65, facing));
  float size = aSize;

  if (aKind < 0.5) {
    alpha *= aExtra > 0.5 ? 1.0 : 0.55;
    alpha *= 0.75 + 0.25*sin(uTime*2.0 + aParam*30.0);
  } else if (aKind < 1.5) {
    born = smoothstep(2.2, 2.8, uTime);
    size *= 1.0 + 0.25*sin(uTime*3.0 + aParam);
    if (uSel > -0.5) {
      bool mine = abs(aParam - uSel*0.7) < 0.05;
      size *= mine ? 1.9 + 0.35*sin(uTime*4.0) : 1.0;
      alpha *= mine ? 1.0 : 0.55;
    }
  } else if (aKind < 2.5) {
    float start = 2.6 + aExtra*3.0;
    float drawn = clamp((uTime - start) / 1.4, 0.0, 1.0);
    born = step(aParam, drawn);
    float head = fract((uTime - start) * 0.32 + aExtra);
    float pulse = exp(-pow((aParam - head) * 14.0, 2.0));
    alpha *= 0.35 + 1.4 * pulse;
    size *= 1.0 + 1.6 * pulse;
    if (uSelArc > -0.5) alpha *= abs(aExtra - uSelArc*0.137) < 0.01 ? 1.8 : 0.2;
  } else if (aKind > 3.5) {
    float show = uSel < -0.5 ? aExtra : (abs(aParam - uSel) < 0.5 ? 1.0 : 0.0);
    born = smoothstep(2.4, 3.0, uTime) * show;
  }
  vAlpha = alpha * born;
  vColor = aColor;
  vKind = aKind;
  gl_PointSize = size * uDpr * (focal / dist) * (min(uScale, 1.4) * 0.9 + 0.1);
}`;

const FRAG = `
precision highp float;
uniform float uTime;
varying vec3 vColor; varying float vAlpha; varying float vKind;
void main(){
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float r = length(c);
  if (r > 1.0) discard;
  float a;
  if (vKind > 3.5) {
    float ring = fract(uTime * 0.45);
    a = smoothstep(0.08, 0.0, abs(r - ring)) * (1.0 - ring) * 0.9;
  } else if (vKind > 0.5 && vKind < 1.5) {
    a = smoothstep(1.0, 0.55, r) + smoothstep(0.5, 0.0, r) * 0.6;
  } else if (vKind < 0.5) {
    a = smoothstep(1.0, 0.35, r);
  } else {
    a = smoothstep(1.0, 0.0, r);
    a *= a;
  }
  gl_FragColor = vec4(vColor * vAlpha * a, vAlpha * a);
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
  return s;
}

type Props = {
  className?: string;
  /** hero : globe décalé pour laisser la place au texte · center : globe centré dans son cadre. */
  layout?: 'hero' | 'center';
  /** Index de la ville (dans `cities`) vers laquelle voler ; null : vue d'ensemble. */
  focus?: number | null;
  /** Élément positionné sur la ville sélectionnée (son coin haut-gauche = la ville). */
  marker?: RefObject<HTMLElement | null>;
};

export default function Globe3D({ className = '', layout = 'hero', focus = null, marker }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  // La boucle de rendu lit ces valeurs sans relancer l'initialisation WebGL.
  const focusRef = useRef<number | null>(focus);
  const changedAt = useRef(0);
  useEffect(() => {
    if (focusRef.current !== focus) changedAt.current = performance.now();
    focusRef.current = focus;
  }, [focus]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: true, premultipliedAlpha: true, alpha: true });
    if (!gl) return; // le dégradé CSS reste visible

    let prog: WebGLProgram;
    try {
      prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        console.warn('Globe3D:', gl.getProgramInfoLog(prog));
        return;
      }
    } catch (err) {
      console.warn('Globe3D:', err);
      return;
    }
    gl.useProgram(prog);

    const geo = buildGeometry();
    const count = geo.length / STRIDE;
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, geo, gl.STATIC_DRAW);
    const F = 4;
    const attrs: [string, number, number][] = [['aPos', 3, 0], ['aColor', 3, 3], ['aSize', 1, 6], ['aKind', 1, 7], ['aParam', 1, 8], ['aExtra', 1, 9]];
    for (const [name, size, off] of attrs) {
      const loc = gl.getAttribLocation(prog, name);
      if (loc < 0) continue;
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, STRIDE * F, off * F);
    }
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uTime = u('uTime'), uYaw = u('uYaw'), uPitch = u('uPitch'), uAspect = u('uAspect'), uScale = u('uScale'), uOffset = u('uOffset'), uDpr = u('uDpr');
    const uSel = u('uSel'), uSelArc = u('uSelArc');

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dpr = 1;
    let w = 1;
    let h = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Parallaxe à la souris.
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 0.5;
      target.y = (e.clientY / window.innerHeight - 0.5) * 0.3;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    // Afrique face à la caméra, Afrique de l'Ouest légèrement à gauche.
    const lon0 = 10 * RAD;
    const lat0 = 8 * RAD;

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    const hqIndex = cities.findIndex((c) => c.status === 'hq');
    // Caméra lissée : elle glisse vers sa cible à chaque image (vol vers une ville, retour à la vue d'ensemble).
    const cam = { yaw: 0, pitch: 0, zoom: 1, init: false };

    let raf = 0;
    const t0 = performance.now();
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible || document.hidden) return;
      const t = reduce ? 12 : (now - t0) / 1000;
      const par = layout === 'center' ? 0.35 : 1; // parallaxe plus discrète en mode exploration
      cur.x += (target.x * par - cur.x) * 0.04;
      cur.y += (target.y * par - cur.y) * 0.04;
      const aspect = w / h;
      const wide = aspect > 1.1;
      const intro = reduce ? 1 : 1 - Math.pow(1 - Math.min(t / 3, 1), 3);
      const base =
        layout === 'center'
          ? Math.min(1.15, aspect * 1.15)
          : wide ? Math.min(1.25, 0.85 * aspect * 0.75) : Math.min(1.1, aspect * 1.45);

      const sel = focusRef.current;
      const city = sel != null ? cities[sel] : undefined;
      let yaw = -lon0 + Math.sin(t * 0.12) * 0.18 + cur.x + (1 - intro) * 1.4;
      let pitch = lat0 + cur.y;
      let zoom = 1;
      if (city) {
        yaw = -city.lon * RAD + cur.x * 0.3 + Math.sin(t * 0.3) * 0.02;
        pitch = city.lat * RAD + cur.y * 0.3;
        // Petit recul au départ puis plongée sur la ville : effet de « vol ».
        const since = (now - changedAt.current) / 1000;
        const far = Math.abs(city.lat) > 30 ? 1.7 : 2.3; // l'Europe est vue d'un peu plus haut
        zoom = far - 1.1 * Math.exp(-Math.pow(since / 0.45, 2));
      }
      if (!cam.init || reduce) {
        Object.assign(cam, { yaw, pitch, zoom, init: true });
      } else {
        const k = sel != null || changedAt.current ? 0.065 : 1; // la vue d'accueil garde son mouvement d'origine
        let dy = yaw - cam.yaw;
        dy = Math.atan2(Math.sin(dy), Math.cos(dy)); // chemin le plus court
        cam.yaw += dy * k;
        cam.pitch += (pitch - cam.pitch) * k;
        cam.zoom += (zoom - cam.zoom) * k;
      }

      const scale = base * (0.82 + 0.18 * intro) * cam.zoom;
      const off: [number, number] = layout === 'center' ? [0, 0] : [wide ? 0.42 : 0, wide ? -0.04 : 0.42];
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, t);
      gl.uniform1f(uYaw, cam.yaw);
      gl.uniform1f(uPitch, cam.pitch);
      gl.uniform1f(uAspect, aspect);
      gl.uniform1f(uScale, scale);
      gl.uniform2f(uOffset, off[0], off[1]);
      gl.uniform1f(uDpr, dpr);
      gl.uniform1f(uSel, sel ?? -1);
      gl.uniform1f(uSelArc, sel != null && sel !== hqIndex ? sel : -1);
      gl.drawArrays(gl.POINTS, 0, count);

      // Étiquette HTML : même projection que le shader.
      const el = marker?.current;
      if (el) {
        if (!city) {
          el.style.opacity = '0';
        } else {
          let [x, y, z] = toXYZ(city.lat, city.lon, 1.006);
          const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
          [x, z] = [cy * x + sy * z, -sy * x + cy * z];
          const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
          [y, z] = [cp * y - sp * z, sp * y + cp * z];
          const k = 2.2 / (3.4 - z);
          const nx = (x * k * scale) / aspect + off[0];
          const ny = y * k * scale + off[1];
          el.style.transform = `translate(${((nx + 1) / 2) * w}px, ${((1 - ny) / 2) * h}px)`;
          el.style.opacity = z > 0.2 ? '1' : '0';
        }
      }
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, [layout, marker]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none block h-full w-full ${className}`} />;
}
