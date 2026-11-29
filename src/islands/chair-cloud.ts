// FIG. 4: 3D molecular point-cloud reconstruction of the owner's registered
// baby-chair render (DECISIONS #18). Plain Canvas 2D; static <img> remains as
// the no-JS fallback.
import { $ } from "./dom";

// [x, y, z, part] where part: 0 = frame/legs, 1 = U-shaped airbag, 2 = tray, 3 = backrest, 4 = seat
type Node3D = [number, number, number, number];
type Bond = [number, number, boolean]; // [i, j, isAirbag]

export function initChairCloud() {
  const cv = $<HTMLCanvasElement>("[data-chair-cloud]");
  const img = cv?.parentElement?.querySelector("img");
  const btn = $<HTMLButtonElement>("[data-chair-toggle]");
  const fig = cv?.closest("figure") ?? cv?.parentElement ?? null;
  const readout = fig ? $<HTMLElement>("[data-fig4-readout]", fig) : null;
  const readoutHint = readout?.dataset.hint ?? "";
  const ctx = cv?.getContext("2d");
  if (!cv || !img || !btn || !fig || !ctx || !("IntersectionObserver" in window)) return;

  let nodes: Node3D[] = [];
  let bonds: Bond[] = [];
  let order: number[] = [];
  let pxArr = new Float32Array(0);
  let pyArr = new Float32Array(0);
  let pzArr = new Float32Array(0);
  let pfArr = new Float32Array(0);

  let raf = 0;
  let visible = false;
  let paused = false;
  let shown = false;
  let hovering = false;
  let w = 0;
  let h = 0;
  let sc = 1;

  // Smooth spring-damped angles + pointer target
  let curYaw = 0;
  let curPitch = 0.12;
  let ptrX = 0.5;
  let ptrY = 0.5;
  let hoverBlend = 0;
  let swayPhase = 0;
  let lastTick = 0;

  const rm = matchMedia("(prefers-reduced-motion: reduce)");
  const css = getComputedStyle(cv);
  const ink = css.getPropertyValue("--ink").trim() || "#151515";
  const ink2 = css.getPropertyValue("--ink-2").trim() || "#3b3832";
  const cobalt = css.getPropertyValue("--cobalt").trim() || "#2340c8";
  const card = css.getPropertyValue("--card").trim() || "#fbfaf6";

  const build = () => {
    const W = 300;
    const H = Math.round((W * img.naturalHeight) / img.naturalWidth);
    const o = document.createElement("canvas");
    o.width = W;
    o.height = H;
    const c = o.getContext("2d", { willReadFrequently: true })!;
    c.drawImage(img, 0, 0, W, H);
    const d = c.getImageData(0, 0, W, H).data;

    const lum = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) {
      const p = i * 4;
      lum[i] = (0.2126 * d[p] + 0.7152 * d[p + 1] + 0.0722 * d[p + 2]) / 255;
    }

    // Collect candidate pixels with bounding box & part segmentation
    type Raw = { x: number; y: number; l: number; part: number; edge: number };
    const raw: Raw[] = [];
    let minX = W, maxX = 0, minY = H, maxY = 0;

    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        const idx = y * W + x;
        const i = idx * 4;
        if (d[i + 3] === 0) continue;
        const r = d[i], g = d[i + 1], b = d[i + 2];
        const l = lum[idx];
        const sat = Math.max(r, g, b) - Math.min(r, g, b);
        if (l >= 0.92 && sat < 18) continue;

        const nx = x / W;
        const ny = y / H;
        // Edge strength keeps tubular legs, tray rim, and airbag contour razor-sharp
        const edge =
          Math.abs(l - lum[idx + 1]) +
          Math.abs(l - lum[idx - 1]) +
          Math.abs(l - lum[idx + W]) +
          Math.abs(l - lum[idx - W]);

        const isAirbag = r - b > 26 && r > g + 8 && ny < 0.35 && nx > 0.42 && nx < 0.52;
        let part = 0; // legs & crossbars
        if (isAirbag) part = 1;
        else if (l > 0.50 && ny > 0.28 && ny < 0.55 && nx > 0.38 && nx < 0.67) part = 2; // tray
        else if (ny < 0.42 && l <= 0.50) part = 3; // backrest
        else if (ny >= 0.42 && ny < 0.74 && nx > 0.43 && nx < 0.64 && !(l > 0.46 && nx < 0.46)) part = 4; // seat/footrest

        raw.push({ x, y, l, part, edge });
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }

    if (!raw.length) throw new Error("empty cloud");

    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    const span = Math.max(maxX - minX, maxY - minY) || 1;

    // Deterministic PRNG
    let s = 17;
    const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);

    // Build stratified candidates: preserve airbag & edges densely, thin flat fills slightly
    const lifted: Node3D[] = [];
    for (const p of raw) {
      const keepProb = p.part === 1 ? 0.92 : p.part === 0 ? 0.78 : p.edge > 0.14 ? 0.88 : 0.34;
      if (rnd() > keepProb) continue;

      const rx = (p.x - cx) / span; // roughly -0.45 .. +0.45
      const ry = (p.y - cy) / span;
      let pz = 0;

      if (p.part === 2) {
        // Tray protrudes forward toward viewer (+z)
        pz = 0.11 + (rx + 0.05) * 0.62 + (ry + 0.04) * 0.28 + (rnd() - 0.5) * 0.032;
      } else if (p.part === 1) {
        // U-shaped airbag sits proudly on front of upper backrest with rounded pillow volume
        const arch = Math.cos(Math.min(1.4, Math.abs(rx) * 6.5));
        pz = -0.10 + 0.065 * arch + (rnd() - 0.5) * 0.042;
      } else if (p.part === 3) {
        // Curved backrest behind airbag
        pz = -0.16 - 0.28 * rx * rx + (rnd() - 0.5) * 0.036;
      } else if (p.part === 4) {
        // Seat & lower apron slope forward from backrest
        pz = -0.05 + rx * 0.48 + (ry - 0.12) * 0.18 + (rnd() - 0.5) * 0.038;
      } else {
        // Splayed 3D legs & crossbars: front-right forward, rear-left back
        pz = rx * 0.88 + (ry > 0.2 ? 0.04 : -0.02) + (rnd() - 0.5) * 0.036;
      }

      lifted.push([
        rx + (rnd() - 0.5) * 0.012,
        ry + (rnd() - 0.5) * 0.012,
        pz,
        p.part,
      ]);
    }

    // Subsample evenly to ~1,750 crisp molecular nodes
    const targetN = 1750;
    const step = Math.max(1, lifted.length / targetN);
    nodes = [];
    for (let k = 0; k < lifted.length; k += step) {
      nodes.push(lifted[Math.floor(k)]);
    }

    // Center & scale so chair fits cleanly inside drafting frame with breathing room
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9, z0 = 9, z1 = -9;
    for (const n of nodes) {
      if (n[0] < x0) x0 = n[0]; if (n[0] > x1) x1 = n[0];
      if (n[1] < y0) y0 = n[1]; if (n[1] > y1) y1 = n[1];
      if (n[2] < z0) z0 = n[2]; if (n[2] > z1) z1 = n[2];
    }
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, mz = (z0 + z1) / 2;
    sc = Math.min(0.68 / (x1 - x0 || 1), 0.72 / (y1 - y0 || 1));
    for (const n of nodes) {
      n[0] = (n[0] - mx) * sc;
      n[1] = (n[1] - my) * sc;
      n[2] = (n[2] - mz) * sc;
    }

    // Precompute short 3D molecular bonds (up to 2 nearest close neighbors per node)
    const N = nodes.length;
    const maxDist2 = 0.034 * 0.034;
    const deg = new Uint8Array(N);
    bonds = [];
    const seen = new Set<number>();

    for (let i = 0; i < N; i++) {
      if (deg[i] >= 2) continue;
      const a = nodes[i];
      let b1 = -1, d1 = maxDist2;
      let b2 = -1, d2 = maxDist2;
      for (let j = i + 1; j < N; j++) {
        const b = nodes[j];
        const dx = a[0] - b[0];
        if (dx * dx > maxDist2) continue;
        const dy = a[1] - b[1];
        const dz = a[2] - b[2];
        const dist2 = dx * dx + dy * dy + dz * dz;
        if (dist2 < 0.00004 || dist2 > maxDist2) continue;
        if (dist2 < d1) {
          d2 = d1; b2 = b1;
          d1 = dist2; b1 = j;
        } else if (dist2 < d2) {
          d2 = dist2; b2 = j;
        }
      }
      for (const j of [b1, b2]) {
        if (j < 0 || deg[i] >= 3 || deg[j] >= 3) continue;
        const key = i * N + j;
        if (seen.has(key)) continue;
        seen.add(key);
        deg[i]++;
        deg[j]++;
        bonds.push([i, j, a[3] === 1 && nodes[j][3] === 1]);
      }
    }

    order = Array.from({ length: N }, (_, i) => i);
    pxArr = new Float32Array(N);
    pyArr = new Float32Array(N);
    pzArr = new Float32Array(N);
    pfArr = new Float32Array(N);
  };

  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = cv.parentElement!.clientWidth - parseFloat(getComputedStyle(cv.parentElement!).paddingLeft) * 2;
    h = Math.round((w * img.naturalHeight) / img.naturalWidth);
    cv.style.height = h + "px";
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const draw = (yaw: number, pitch: number, boost: number) => {
    ctx.clearRect(0, 0, w, h);
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const k = Math.min(w, h) * 1.15;
    const N = nodes.length;

    let minZ = 9, maxZ = -9;
    for (let i = 0; i < N; i++) {
      const [nx, ny, nz] = nodes[i];
      const x = nx * cy + nz * sy;
      const z0 = -nx * sy + nz * cy;
      const y = ny * cp - z0 * sp;
      const z = pyRotateZ(ny, z0, cp, sp);
      const f = 2.0 / (2.0 - z);
      pxArr[i] = w / 2 + x * k * f;
      pyArr[i] = h / 2 + y * k * f;
      pzArr[i] = z;
      pfArr[i] = f;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    }
    const zSpan = maxZ - minZ || 1;

    // 1. Molecular lattice bonds (hairline covalent edges)
    ctx.lineCap = "round";
    ctx.lineWidth = Math.max(0.7, w * 0.0012);
    ctx.strokeStyle = ink;
    ctx.globalAlpha = 0.26 + boost * 0.14;
    ctx.beginPath();
    for (let i = 0; i < bonds.length; i++) {
      const [a, b, isAb] = bonds[i];
      if (isAb) continue;
      ctx.moveTo(pxArr[a], pyArr[a]);
      ctx.lineTo(pxArr[b], pyArr[b]);
    }
    ctx.stroke();

    ctx.lineWidth = Math.max(0.9, w * 0.0015);
    ctx.strokeStyle = cobalt;
    ctx.globalAlpha = 0.42 + boost * 0.18;
    ctx.beginPath();
    for (let i = 0; i < bonds.length; i++) {
      const [a, b, isAb] = bonds[i];
      if (!isAb) continue;
      ctx.moveTo(pxArr[a], pyArr[a]);
      ctx.lineTo(pxArr[b], pyArr[b]);
    }
    ctx.stroke();

    // 2. Depth-sort molecular nodes back-to-front
    order.sort((a, b) => pzArr[a] - pzArr[b]);

    // 3. Draw 3D shaded atom spheres (back-to-front)
    const baseR = Math.max(1.3, w * 0.0031 * (1 + boost * 0.08));
    for (let kIdx = 0; kIdx < N; kIdx++) {
      const i = order[kIdx];
      const depth = (pzArr[i] - minZ) / zSpan; // 0 = back, 1 = front
      const part = nodes[i][3];
      const x = pxArr[i];
      const y = pyArr[i];
      const f = pfArr[i];
      const r = baseR * f * (0.76 + 0.42 * depth) * (part === 1 ? 1.18 : 1);

      ctx.globalAlpha = part === 1 ? 0.84 + 0.16 * depth : 0.56 + 0.42 * depth;
      ctx.fillStyle = part === 1 ? cobalt : depth > 0.42 ? ink : ink2;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 6.2832);
      ctx.fill();

      // Crisp off-center highlight on larger foreground spheres so atoms read 3D
      if (depth > 0.45 && r > 1.75) {
        ctx.globalAlpha = 0.46 * depth;
        ctx.fillStyle = card;
        ctx.beginPath();
        ctx.arc(x - r * 0.28, y - r * 0.28, r * 0.3, 0, 6.2832);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  };

  function pyRotateZ(py: number, z0: number, cp: number, sp: number) {
    return py * sp + z0 * cp;
  }

  const frame = (now: number) => {
    raf = 0;
    if (!visible || document.hidden || rm.matches) {
      lastTick = 0;
      return;
    }
    const dt = lastTick ? Math.min(0.05, (now - lastTick) / 1000) : 0.016;
    lastTick = now;

    if (!paused && !hovering) {
      swayPhase += (dt / 9) * 6.2832;
    }

    const targetYaw = hovering ? (ptrX - 0.5) * 0.96 : (Math.PI / 8.5) * Math.sin(swayPhase);
    const targetPitch = hovering ? 0.12 + (ptrY - 0.5) * 0.42 : 0.12 + 0.03 * Math.cos(swayPhase * 0.7);
    const targetBoost = hovering ? 1 : 0;

    const ease = 1 - Math.exp(-dt * 9);
    curYaw += (targetYaw - curYaw) * ease;
    curPitch += (targetPitch - curPitch) * ease;
    hoverBlend += (targetBoost - hoverBlend) * ease;

    draw(curYaw, curPitch, hoverBlend);

    // Keep animating while unpaused, hovering, or settling back to rest
    const settled =
      paused &&
      !hovering &&
      Math.abs(hoverBlend) < 0.01 &&
      Math.abs(curYaw - (Math.PI / 8.5) * Math.sin(swayPhase)) < 0.002;
    if (!settled) {
      raf = requestAnimationFrame(frame);
    } else {
      lastTick = 0;
    }
  };

  const run = () => {
    if (raf || !shown) return;
    if (rm.matches) return draw(0.28, 0.12, 0);
    lastTick = 0;
    raf = requestAnimationFrame(frame);
  };

  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    lastTick = 0;
  };

  const sync = () => {
    if (rm.matches) {
      stop();
      btn.hidden = true;
      if (shown) draw(0.28, 0.12, 0);
    } else {
      btn.hidden = !shown;
      if (visible && (!paused || hovering) && !document.hidden) run();
    }
  };

  const show = () => {
    size();
    curYaw = rm.matches ? 0.28 : 0;
    curPitch = 0.12;
    draw(curYaw, curPitch, 0);
    shown = true;
    img.hidden = true;
    cv.hidden = false;
    if (readout) {
      readout.hidden = false;
      readout.textContent = readoutHint;
    }
    requestAnimationFrame(() => cv.setAttribute("data-on", ""));
    sync();
  };

  let started = false;
  const start = () => {
    started = true;
    const go = () => {
      try {
        build();
        show();
      } catch (e) {
        console.warn("chair cloud failed", e);
      }
    };
    if (img.complete && img.naturalWidth) go();
    else {
      img.loading = "eager";
      img.addEventListener("load", go, { once: true });
    }
  };

  // Interactive hover & touch steering on the figure / canvas
  const updatePointer = (e: PointerEvent) => {
    const rect = cv.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    ptrX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    ptrY = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
  };

  fig.addEventListener("pointerenter", (e) => {
    if (rm.matches) return;
    hovering = true;
    if (readout) readout.textContent = "Interactive 3D view: move pointer or touch to rotate the model.";
    updatePointer(e);
    run();
  });
  fig.addEventListener("pointermove", (e) => {
    if (!hovering || rm.matches) return;
    updatePointer(e);
  });
  fig.addEventListener("pointerdown", (e) => {
    if (rm.matches) return;
    if ((e.target as Element)?.closest("button")) return;
    hovering = true;
    if (readout) readout.textContent = "Interactive 3D view: move pointer or touch to rotate the model.";
    updatePointer(e);
    run();
  });
  fig.addEventListener("pointerleave", () => {
    hovering = false;
    if (readout) readout.textContent = readoutHint;
    if (shown && !rm.matches && visible) run();
  });

  new IntersectionObserver(
    (es) => {
      visible = es.some((e) => e.isIntersecting);
      if (visible && !started) start();
      else if (visible) sync();
      else stop();
    },
    { rootMargin: "100px" },
  ).observe(cv.parentElement!);

  btn.addEventListener("click", () => {
    paused = !paused;
    btn.setAttribute("aria-pressed", String(paused));
    btn.textContent = paused ? "Play rotation" : "Pause rotation";
    if (paused) {
      if (!hovering) stop();
    } else {
      run();
    }
  });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : sync()));
  rm.addEventListener("change", sync);
  addEventListener("resize", () => {
    if (shown) {
      size();
      draw(curYaw, curPitch, hoverBlend);
    }
  });
}
