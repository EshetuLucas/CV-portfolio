import * as THREE from "three";
import { makePhone } from "./phone";

const FOV = 28;
const DIST = 2.55;
const SLIDE_EVERY = 2.6; // seconds between screens inside a phone
const SLIDE_TIME = 0.7;
const TURN = Math.PI * 2;

const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Soft panels in the dark, so the metal and glass have something to mirror. */
function makeEnv(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color("#04070c");
  const panel = (color: string, power: number, w: number, h: number, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide })
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  panel("#ffffff", 7, 3, 8, -7, 3, 4);
  panel("#dcefff", 5, 7, 2, 1, 8, 3);
  panel("#4f8ef7", 9, 3, 9, 8, 0, 1);
  panel("#8b5cf6", 6, 8, 3, 0, -8, 3);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const map = pmrem.fromScene(room, 0.03).texture;
  pmrem.dispose();
  room.traverse((o) => {
    const m = o as THREE.Mesh;
    m.geometry?.dispose();
    (m.material as THREE.Material | undefined)?.dispose();
  });
  return map;
}

/** A phone whose picture is drawn on a canvas, so one screen can slide over another. */
function makeLivePhone(env: THREE.Texture, anisotropy: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 1316;
  const ctx = canvas.getContext("2d")!;
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = anisotropy;
  const phone = makePhone(env);
  phone.setScreen(map);

  let images: HTMLImageElement[] = [];
  let at = 0;
  let wait = 0;
  let slide = 0; // 0 when still, otherwise how far the next screen has come
  let drawn = "";
  let video: HTMLVideoElement | null = null;

  const paint = () => {
    const from = images[at % images.length];
    const to = images[(at + 1) % images.length];
    const key = `${from.src}|${slide}`;
    if (key === drawn) return;
    drawn = key;
    const x = Math.round(ease(slide) * canvas.width);
    ctx.drawImage(from, -x * 0.35, 0, canvas.width, canvas.height);
    if (slide > 0) ctx.drawImage(to, canvas.width - x, 0, canvas.width, canvas.height);
    map.needsUpdate = true;
  };

  return {
    group: phone.group,
    show(next: HTMLImageElement[], start: number, film: HTMLVideoElement | null = null) {
      images = next;
      video = film;
      drawn = "";
      at = start;
      wait = 0;
      slide = 0;
      paint();
    },
    update(dt: number) {
      // Until the video plays, or if the browser won't play it, the screens do.
      if (video && !video.paused && video.readyState >= 2) {
        const key = `video|${video.currentTime}`;
        if (key !== drawn) {
          drawn = key;
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          map.needsUpdate = true;
        }
        return;
      }
      if (images.length < 2) return;
      if (slide > 0) {
        slide += dt / SLIDE_TIME;
        if (slide >= 1) {
          slide = 0;
          at++;
        }
      } else if ((wait += dt) > SLIDE_EVERY) {
        wait = 0;
        slide = 0.001;
      }
      paint();
    },
    dispose: () => map.dispose(),
  };
}

const loadImage = async (src: string) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
};

export function startShowcase(canvas: HTMLCanvasElement, apps: { screens: string[]; video?: string }[], calm: boolean) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 20);
  camera.position.z = DIST;
  const env = makeEnv(renderer);
  const key = new THREE.DirectionalLight("#ffffff", 1.6);
  key.position.set(-4, 6, 8);
  scene.add(key, new THREE.AmbientLight("#c4d4ff", 0.5));

  const anisotropy = renderer.capabilities.getMaxAnisotropy();
  const front = makeLivePhone(env, anisotropy);
  const back = makeLivePhone(env, anisotropy);
  scene.add(back.group, front.group);

  const cache = new Map<number, Promise<HTMLImageElement[]>>();
  const load = (i: number) => {
    let p = cache.get(i);
    if (!p) {
      p = Promise.all(apps[i].screens.map(loadImage));
      p.catch(() => cache.delete(i));
      cache.set(i, p);
    }
    return p;
  };

  let stopped = false;
  let near = true;
  let wanted = 0;
  let pending: HTMLImageElement[] | null = null;
  let spin = 0;
  let spinTo = 0;
  let t = 0;
  let entered = calm ? 1 : 0;
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  const drag = { on: false, x: 0, turn: 0 };

  const films = new Map<string, HTMLVideoElement>();
  let film: HTMLVideoElement | null = null;
  const filmOf = (i: number) => {
    const src = apps[i].video;
    if (!src || calm) return null;
    let v = films.get(src);
    if (!v) {
      v = document.createElement("video");
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.src = src;
      films.set(src, v);
    }
    return v;
  };
  /** Plays only the video on show, and only while it can be seen. */
  const playFilm = () => {
    films.forEach((v) => {
      if (v !== film || stopped || !near || document.hidden) v.pause();
      else v.play().catch(() => {});
    });
  };

  const put = (images: HTMLImageElement[]) => {
    film = filmOf(wanted);
    playFilm();
    front.show(images, 0, film);
    back.show(images, images.length > 1 ? 1 : 0);
    back.group.visible = images.length > 1;
  };

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Both phones need about this much width, so a narrow box steps back.
    camera.position.z = DIST * Math.max(1, 0.86 / camera.aspect);
    camera.updateProjectionMatrix();
    draw(0);
  };

  function draw(dt: number) {
    const soft = (rate: number) => (calm ? 1 : 1 - Math.exp(-dt * rate));
    if (!calm) t += dt;
    entered = Math.min(1, entered + dt / 1.5);
    const intro = 1 - Math.pow(1 - entered, 4);
    mouse.sx = mix(mouse.sx, mouse.x, soft(4));
    mouse.sy = mix(mouse.sy, mouse.y, soft(4));
    if (!drag.on) drag.turn = mix(drag.turn, 0, soft(3));
    spin = mix(spin, spinTo, soft(4.2));
    // The app changes while only the backs can be seen.
    if (pending && (calm || spinTo - spin < TURN * 0.5)) {
      put(pending);
      pending = null;
    }
    if (!calm && !pending) {
      front.update(dt);
      back.update(dt);
    }

    const f = front.group;
    // An app with one screen has the stage to itself.
    f.position.set(back.group.visible ? 0.17 : 0, -0.02 + Math.sin(t * 0.9) * 0.014 - (1 - intro) * 0.9, 0.1);
    f.rotation.set(
      0.05 + mouse.sy * 0.09,
      -0.36 + spin + drag.turn + mouse.sx * 0.16 - (1 - intro) * 2.4,
      -0.07 + Math.sin(t * 0.55) * 0.012
    );
    const b = back.group;
    b.scale.setScalar(0.92);
    b.position.set(-0.27, 0.05 + Math.sin(t * 0.8 + 2) * 0.017 - (1 - intro) * 1.3, -0.42);
    b.rotation.set(0.08 + mouse.sy * 0.06, 0.42 + spin + drag.turn * 0.6 + mouse.sx * 0.12 + (1 - intro) * 2, 0.09);
    renderer.render(scene, camera);
  }

  // Only draw while the phones can be seen.
  let frame = 0;
  let last = 0;
  const loop = (time: number) => {
    frame = requestAnimationFrame(loop);
    draw(Math.min((time - last) / 1000, 0.05));
    last = time;
  };
  const run = () => {
    cancelAnimationFrame(frame);
    playFilm();
    if (stopped || !near || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  };
  const seen = new IntersectionObserver(([e]) => {
    near = e.isIntersecting;
    run();
  });
  const watch = new ResizeObserver(resize);

  const onMove = (e: PointerEvent) => {
    if (drag.on) drag.turn += (e.clientX - drag.x) * 0.011;
    drag.x = e.clientX;
    if (calm || e.pointerType !== "mouse") return;
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  const onDown = (e: PointerEvent) => {
    drag.on = true;
    drag.x = e.clientX;
  };
  const onUp = () => {
    drag.on = false;
    drag.turn %= TURN;
  };

  const ready = load(0).then((images) => {
    if (stopped) return;
    if (wanted === 0) put(images);
    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    document.addEventListener("visibilitychange", run);
    watch.observe(canvas);
    seen.observe(canvas);
  });

  return {
    ready,
    show(i: number) {
      if (i === wanted) return;
      wanted = i;
      load(i)
        .then((images) => {
          if (stopped || wanted !== i) return;
          pending = images;
          if (!calm) spinTo += TURN;
          // Have the next one waiting.
          load((i + 1) % apps.length).catch(() => {});
        })
        .catch(() => {});
    },
    stop() {
      stopped = true;
      cancelAnimationFrame(frame);
      films.forEach((v) => {
        v.pause();
        v.removeAttribute("src");
        v.load();
      });
      films.clear();
      watch.disconnect();
      seen.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      document.removeEventListener("visibilitychange", run);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mats = m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : [];
        mats.forEach((x) => {
          (x as THREE.MeshPhysicalMaterial).map?.dispose();
          x.dispose();
        });
      });
      front.dispose();
      back.dispose();
      env.dispose();
      renderer.dispose();
    },
  };
}
