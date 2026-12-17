"use client";

import React, { useEffect, useRef, useState } from "react";

const V_COUNT = 6733;
const PASS0_COUNT = 9576;
const PASS1_COUNT = 1140;

function srgbToLin(c: number): number {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function hexToLin(hex: number): [number, number, number] {
  return [
    srgbToLin(((hex >> 16) & 0xff) / 255),
    srgbToLin(((hex >> 8) & 0xff) / 255),
    srgbToLin((hex & 0xff) / 255),
  ];
}

// Match materials: greenFront, greenSide, darkFront, darkSide, whiteFront, whiteSide
const MATERIAL_LINEAR_COLORS: readonly [number, number, number][] = [
  hexToLin(0x95bf46),
  hexToLin(0x7ca836),
  hexToLin(0x5e8e3e),
  hexToLin(0x48702c),
  hexToLin(0xffffff),
  hexToLin(0xeeeeee),
];

function decodeShopifyBuffer(buffer: ArrayBuffer) {
  const dv = new DataView(buffer);
  const vertexData = new Float32Array(V_COUNT * 9);
  let byteOff = 0;
  for (let v = 0; v < V_COUNT; v++) {
    const base = v * 9;
    vertexData[base] = dv.getInt16(byteOff, true) / 500;
    vertexData[base + 1] = dv.getInt16(byteOff + 2, true) / 500;
    vertexData[base + 2] = dv.getInt16(byteOff + 4, true) / 500;
    vertexData[base + 3] = dv.getInt16(byteOff + 6, true) / 16000;
    vertexData[base + 4] = dv.getInt16(byteOff + 8, true) / 16000;
    vertexData[base + 5] = dv.getInt16(byteOff + 10, true) / 16000;
    const matId = dv.getInt16(byteOff + 12, true);
    const col = MATERIAL_LINEAR_COLORS[matId] ?? MATERIAL_LINEAR_COLORS[0];
    vertexData[base + 6] = col[0];
    vertexData[base + 7] = col[1];
    vertexData[base + 8] = col[2];
    byteOff += 14;
  }

  const idx0 = new Uint16Array(PASS0_COUNT);
  for (let i = 0; i < PASS0_COUNT; i++) {
    idx0[i] = dv.getUint16(byteOff, true);
    byteOff += 2;
  }
  const idx1 = new Uint16Array(PASS1_COUNT);
  for (let i = 0; i < PASS1_COUNT; i++) {
    idx1[i] = dv.getUint16(byteOff, true);
    byteOff += 2;
  }
  return { vertexData, idx0, idx1 };
}

function makePerspective(fovDeg: number, aspect: number, near: number, far: number): Float32Array {
  const f = 1 / Math.tan(((fovDeg * Math.PI) / 180) * 0.5);
  const nf = 1 / (near - far);
  const out = new Float32Array(16);
  out[0] = f / aspect;
  out[5] = f;
  out[10] = (far + near) * nf;
  out[11] = -1;
  out[14] = 2 * far * near * nf;
  return out;
}

function makeLookAt(
  ex: number,
  ey: number,
  ez: number,
  cx: number,
  cy: number,
  cz: number
): Float32Array {
  let zx = ex - cx;
  let zy = ey - cy;
  let zz = ez - cz;
  let len = Math.hypot(zx, zy, zz) || 1;
  zx /= len; zy /= len; zz /= len;

  let xx = zz, xy = 0, xz = -zx;
  len = Math.hypot(xx, xy, xz) || 1;
  xx /= len; xy /= len; xz /= len;

  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;

  const out = new Float32Array(16);
  out[0] = xx; out[1] = yx; out[2] = zx; out[3] = 0;
  out[4] = xy; out[5] = yy; out[6] = zy; out[7] = 0;
  out[8] = xz; out[9] = yz; out[10] = zz; out[11] = 0;
  out[12] = -(xx * ex + xy * ey + xz * ez);
  out[13] = -(yx * ex + yy * ey + yz * ez);
  out[14] = -(zx * ex + zy * ey + zz * ez);
  out[15] = 1;
  return out;
}

function makeModelAndNormal(
  tx: number, ty: number, tz: number,
  rx: number, ry: number, rz: number,
  s: number, modelOut: Float32Array, normOut: Float32Array
) {
  const cx = Math.cos(rx), sx = Math.sin(rx);
  const cy = Math.cos(ry), sy = Math.sin(ry);
  const cz = Math.cos(rz), sz = Math.sin(rz);

  const ae = cx * cz, af = cx * sz, be = sx * cz, bf = sx * sz;
  const r00 = cy * cz;
  const r01 = -cy * sz;
  const r02 = sy;
  const r10 = af + be * sy;
  const r11 = ae - bf * sy;
  const r12 = -sx * cy;
  const r20 = bf - ae * sy;
  const r21 = be + af * sy;
  const r22 = cx * cy;

  modelOut[0] = r00 * s; modelOut[1] = r10 * s; modelOut[2] = r20 * s; modelOut[3] = 0;
  modelOut[4] = r01 * s; modelOut[5] = r11 * s; modelOut[6] = r21 * s; modelOut[7] = 0;
  modelOut[8] = r02 * s; modelOut[9] = r12 * s; modelOut[10] = r22 * s; modelOut[11] = 0;
  modelOut[12] = tx; modelOut[13] = ty; modelOut[14] = tz; modelOut[15] = 1;

  normOut[0] = r00; normOut[1] = r10; normOut[2] = r20;
  normOut[3] = r01; normOut[4] = r11; normOut[5] = r21;
  normOut[6] = r02; normOut[7] = r12; normOut[8] = r22;
}

function mulMat4(a: Float32Array, b: Float32Array, out: Float32Array) {
  for (let col = 0; col < 4; col++) {
    const c = col * 4;
    const b0 = b[c], b1 = b[c + 1], b2 = b[c + 2], b3 = b[c + 3];
    out[c]     = a[0] * b0 + a[4] * b1 + a[8]  * b2 + a[12] * b3;
    out[c + 1] = a[1] * b0 + a[5] * b1 + a[9]  * b2 + a[13] * b3;
    out[c + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
    out[c + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
  }
}

const VERT_SRC = `
attribute vec3 aPos;
attribute vec3 aNorm;
attribute vec3 aColor;
uniform mat4 uMvp;
uniform mat3 uNormMat;
varying vec3 vColor;
void main() {
  gl_Position = uMvp * vec4(aPos, 1.0);
  vec3 N = normalize(uNormMat * aNorm);
  vec3 L1 = vec3(0.3207, 0.7127, 0.6236);
  vec3 L2 = vec3(-0.6301, 0.4537, 0.6301);
  vec3 L3 = vec3(0.0, 0.9138, -0.4061);
  float light = 0.275
    + 0.43 * max(dot(N, L1), 0.0)
    + 0.19 * max(dot(N, L2), 0.0)
    + 0.115 * max(dot(N, L3), 0.0);
  vColor = aColor * light;
}
`;

const FRAG_SRC = `
precision mediump float;
varying vec3 vColor;
float linToSrgb(float c) {
  return c <= 0.0031308 ? c * 12.92 : 1.055 * pow(max(c, 0.0), 1.0 / 2.4) - 0.055;
}
void main() {
  gl_FragColor = vec4(
    clamp(linToSrgb(vColor.r), 0.0, 1.0),
    clamp(linToSrgb(vColor.g), 0.0, 1.0),
    clamp(linToSrgb(vColor.b), 0.0, 1.0),
    1.0
  );
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export default function Hero3DCanvas({ onReady }: { onReady?: () => void } = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onReadyRef = useRef(onReady);
  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);
  const [hasWebGLFallback, setHasWebGLFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || typeof window === "undefined") return;

    let isMobileViewport = window.innerWidth <= 991;
    const gl =
      (canvas.getContext("webgl", {
        alpha: true,
        antialias: true,
        powerPreference: isMobileViewport ? "default" : "high-performance",
      }) as WebGLRenderingContext | null) ||
      (canvas.getContext("experimental-webgl", {
        alpha: true,
        antialias: true,
      }) as WebGLRenderingContext | null);

    if (!gl) {
      setTimeout(() => setHasWebGLFallback(true), 0);
      return;
    }

    let vs: WebGLShader | null = null;
    let fs: WebGLShader | null = null;
    let prog: WebGLProgram | null = null;
    let vbo: WebGLBuffer | null = null;
    let ibo0: WebGLBuffer | null = null;
    let ibo1: WebGLBuffer | null = null;
    let uMvp: WebGLUniformLocation | null = null;
    let uNormMat: WebGLUniformLocation | null = null;

    function getResponsiveSettings() {
      const w = window.innerWidth || 1440;
      if (w <= 479) return { cameraZ: 80, cameraY: 0.1, logoY: 3.8, scale: 0.82 };
      if (w <= 767) return { cameraZ: 82, cameraY: 0.1, logoY: 3.6, scale: 0.82 };
      if (w <= 991) return { cameraZ: 88, cameraY: 0.0, logoY: 3.2, scale: 0.80 };
      return { cameraZ: 92, cameraY: -0.6, logoY: 3.6, scale: 0.78 };
    }

    let config = getResponsiveSettings();
    let dpr = isMobileViewport ? 0.9 : Math.min(window.devicePixelRatio || 1, 1.5);

    let projMat = makePerspective(36, 1, 2, 300);
    let viewMat = makeLookAt(0, 0, config.cameraZ, 0, config.cameraY, 0);
    const vpMat = new Float32Array(16);
    const modelMat = new Float32Array(16);
    const mvpMat = new Float32Array(16);
    const normMat = new Float32Array(9);

    function syncCanvasSize() {
      if (!container || !canvas || !gl) return;
      const w = container.clientWidth > 50 ? container.clientWidth : 400;
      const h = container.clientHeight > 50 ? container.clientHeight : 460;
      const pw = Math.max(1, Math.round(w * dpr));
      const ph = Math.max(1, Math.round(h * dpr));
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      gl.viewport(0, 0, pw, ph);
      projMat = makePerspective(36, w / h, 2, 300);
      viewMat = makeLookAt(0, 0, config.cameraZ, 0, config.cameraY, 0);
      mulMat4(projMat, viewMat, vpMat);
    }

    function onResize() {
      isMobileViewport = window.innerWidth <= 991;
      dpr = isMobileViewport ? 0.9 : Math.min(window.devicePixelRatio || 1, 1.5);
      config = getResponsiveSettings();
      syncCanvasSize();
    }
    window.addEventListener("resize", onResize, { passive: true });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const initialRotX = 0.04;
    const initialRotY = -0.28;
    let currentRotationY = initialRotY;
    let entranceStart = performance.now();
    const entranceDurationMs = 700;
    let lastTime = entranceStart;
    let lastRenderAt = 0;
    let signaledReady = false;
    let slowFrames = 0;
    let isDestroyed = false;
    let isVisible = true;
    let meshReady = false;
    let animId = 0;
    let cooldownTimer = 0;

    function queueNextFrame(waitMs = 0) {
      if (isDestroyed || !isVisible || !meshReady) return;
      if (waitMs > 0) {
        cooldownTimer = window.setTimeout(() => {
          if (!isDestroyed && isVisible && meshReady) animId = requestAnimationFrame(animate);
        }, waitMs);
      } else {
        animId = requestAnimationFrame(animate);
      }
    }

    function animate(now: number) {
      if (isDestroyed || !isVisible || !gl || !meshReady || !ibo0 || !ibo1) return;
      if (isMobileViewport && lastRenderAt > 0 && now - lastRenderAt < 42) {
        queueNextFrame();
        return;
      }

      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      lastRenderAt = now;

      let entScale = 1;
      let entSpin = 0;
      let entY = 0;
      if (!prefersReducedMotion) {
        const progress = Math.min(1, (now - entranceStart) / entranceDurationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        entScale = 0.96 + 0.04 * eased;
        entSpin = -Math.PI * 0.25 * (1 - eased);
        entY = -1.5 * (1 - eased);
      }

      currentRotationY += 0.45 * delta;
      const rotY = currentRotationY + entSpin;
      const bobOffset = Math.sin(now * 0.0018) * 1.5 * config.scale;
      const posY = config.logoY + entY + bobOffset * entScale;
      const rotX = initialRotX + Math.sin(now * 0.0012) * 0.035;
      const rotZ = Math.cos(now * 0.001) * 0.025;
      const totalScale = config.scale * entScale;

      makeModelAndNormal(0, posY, 0, rotX, rotY, rotZ, totalScale, modelMat, normMat);
      mulMat4(vpMat, modelMat, mvpMat);

      const t0 = performance.now();
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(uMvp, false, mvpMat);
      gl.uniformMatrix3fv(uNormMat, false, normMat);

      gl.disable(gl.POLYGON_OFFSET_FILL);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo0);
      gl.drawElements(gl.TRIANGLES, PASS0_COUNT, gl.UNSIGNED_SHORT, 0);

      gl.enable(gl.POLYGON_OFFSET_FILL);
      gl.polygonOffset(-1, -1);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo1);
      gl.drawElements(gl.TRIANGLES, PASS1_COUNT, gl.UNSIGNED_SHORT, 0);
      gl.disable(gl.POLYGON_OFFSET_FILL);
      const renderCostMs = performance.now() - t0;

      if (!signaledReady) {
        signaledReady = true;
        onReadyRef.current?.();
      }

      if (renderCostMs > 16) {
        slowFrames += 1;
        if (slowFrames >= 2 && dpr > 0.8) {
          dpr = 0.8;
          syncCanvasSize();
        }
        queueNextFrame(Math.min(600, Math.round(renderCostMs * 10)));
        return;
      }

      slowFrames = 0;
      queueNextFrame();
    }

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          const nextVisible = entries.some((entry) => entry.isIntersecting);
          if (nextVisible === isVisible) return;
          isVisible = nextVisible;
          if (isVisible) {
            lastTime = performance.now();
            queueNextFrame();
          } else {
            if (animId) cancelAnimationFrame(animId);
            if (cooldownTimer) window.clearTimeout(cooldownTimer);
            animId = 0;
          }
        },
        { rootMargin: "120px 0px" }
      );
      io.observe(container);
    }

    let setupDone = false;
    let fetchedBuf: ArrayBuffer | null = null;
    let setupRaf = 0;
    let uploadRaf = 0;

    function tryUploadMesh() {
      if (isDestroyed || !gl || !setupDone || !fetchedBuf || !prog || meshReady || uploadRaf) return;
      const buf = fetchedBuf;
      fetchedBuf = null;
      uploadRaf = requestAnimationFrame(() => {
        uploadRaf = 0;
        if (isDestroyed || !gl || !prog) return;
        const mesh = decodeShopifyBuffer(buf);
        vbo = gl.createBuffer();
        ibo0 = gl.createBuffer();
        ibo1 = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
        gl.bufferData(gl.ARRAY_BUFFER, mesh.vertexData, gl.STATIC_DRAW);

        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo0);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.idx0, gl.STATIC_DRAW);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo1);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.idx1, gl.STATIC_DRAW);

        const stride = 9 * 4;
        const aPos = gl.getAttribLocation(prog, "aPos");
        const aNorm = gl.getAttribLocation(prog, "aNorm");
        const aColor = gl.getAttribLocation(prog, "aColor");
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, stride, 0);
        gl.enableVertexAttribArray(aNorm);
        gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, stride, 3 * 4);
        gl.enableVertexAttribArray(aColor);
        gl.vertexAttribPointer(aColor, 3, gl.FLOAT, false, stride, 6 * 4);

        meshReady = true;
        entranceStart = performance.now();
        lastTime = entranceStart;
        queueNextFrame();
      });
    }

    fetch("/models/shopify-bag.bin")
      .then((res) => {
        if (!res.ok) throw new Error("Failed loading 3D model");
        return res.arrayBuffer();
      })
      .then((buf) => {
        if (isDestroyed) return;
        fetchedBuf = buf;
        tryUploadMesh();
      })
      .catch(() => {
        if (!isDestroyed) setHasWebGLFallback(true);
      });

    setupRaf = requestAnimationFrame(() => {
      setupRaf = 0;
      if (isDestroyed || !gl) return;
      vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      prog = gl.createProgram();
      if (!vs || !fs || !prog) {
        setHasWebGLFallback(true);
        return;
      }
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        setHasWebGLFallback(true);
        return;
      }
      gl.useProgram(prog);
      uMvp = gl.getUniformLocation(prog, "uMvp");
      uNormMat = gl.getUniformLocation(prog, "uNormMat");
      gl.enable(gl.DEPTH_TEST);
      gl.disable(gl.CULL_FACE);
      gl.clearColor(0, 0, 0, 0);
      syncCanvasSize();
      setupDone = true;
      tryUploadMesh();
    });

    return () => {
      isDestroyed = true;
      io?.disconnect();
      if (setupRaf) cancelAnimationFrame(setupRaf);
      if (uploadRaf) cancelAnimationFrame(uploadRaf);
      if (animId) cancelAnimationFrame(animId);
      if (cooldownTimer) window.clearTimeout(cooldownTimer);
      window.removeEventListener("resize", onResize);
      if (vbo) gl.deleteBuffer(vbo);
      if (ibo0) gl.deleteBuffer(ibo0);
      if (ibo1) gl.deleteBuffer(ibo1);
      if (prog) gl.deleteProgram(prog);
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
    };
  }, []);

  if (hasWebGLFallback) {
    return (
      <div
        className="hero__3d-fallback"
        aria-hidden="true"
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: "clamp(200px, 50vw, 280px)",
            height: "clamp(200px, 50vw, 280px)",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(149, 191, 70, 0.24) 0%, rgba(0, 190, 255, 0.08) 45%, transparent 72%)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="hero__3d-wrapper"
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "grab",
        userSelect: "none",
        touchAction: "pan-y",
        zIndex: 15,
        filter:
          "drop-shadow(0 28px 38px rgba(0, 0, 0, 0.95)) drop-shadow(0 12px 18px rgba(0, 0, 0, 0.9))",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
        }}
      />
    </div>
  );
}
