"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import Image from "next/image";

// Embedded authentic Shopify SVG definition for 100% offline & deployment reliability
const EMBEDDED_SHOPIFY_SVG = `<svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M46.3675 10.9967C46.329 10.7167 46.0837 10.5618 45.881 10.5447C45.6786 10.5278 41.3965 10.2104 41.3965 10.2104C41.3965 10.2104 38.4226 7.25796 38.0962 6.93117C37.7696 6.60457 37.1317 6.70391 36.8841 6.77678C36.8477 6.78752 36.2344 6.97681 35.2199 7.29076C34.2264 4.43207 32.4732 1.80506 29.3888 1.80506C29.3036 1.80506 29.216 1.80851 29.1283 1.8135C28.2511 0.653414 27.1645 0.149414 26.2259 0.149414C19.0408 0.149414 15.6082 9.13147 14.5319 13.6959C11.7399 14.561 9.75654 15.176 9.5032 15.2556C7.94479 15.7445 7.8955 15.7936 7.69087 17.262C7.53687 18.3738 3.45923 49.9081 3.45923 49.9081L35.2331 55.8614L52.4493 52.137C52.4493 52.137 46.4055 11.2767 46.3675 10.9967ZM33.4637 7.83388L30.7751 8.66602C30.7761 8.47654 30.7771 8.29013 30.7771 8.08626C30.7771 6.30961 30.5304 4.87911 30.1348 3.74511C31.7241 3.94457 32.7825 5.75287 33.4637 7.83388ZM28.1633 4.09741C28.6051 5.20457 28.8924 6.79347 28.8924 8.93758C28.8924 9.04728 28.8915 9.14758 28.8905 9.24903C27.1421 9.79062 25.2421 10.3786 23.3379 10.9685C24.4071 6.84218 26.4112 4.8492 28.1633 4.09741ZM26.0286 2.07662C26.3387 2.07662 26.6511 2.18191 26.9501 2.38769C24.6474 3.47125 22.1791 6.20029 21.1368 11.6501L16.7477 13.0095C17.9686 8.85262 20.8677 2.07662 26.0286 2.07662Z" fill="#95BF46"/>
<path d="M45.8812 10.5448C45.6789 10.5279 41.3968 10.2105 41.3968 10.2105C41.3968 10.2105 38.4228 7.25802 38.0964 6.93123C37.9743 6.80964 37.8095 6.74731 37.6373 6.72046L35.2349 55.861L52.4495 52.137C52.4495 52.137 46.4057 11.2768 46.3677 10.9968C46.3292 10.7168 46.0839 10.5618 45.8812 10.5448Z" fill="#5E8E3E"/>
<path d="M29.3889 20.0573L27.266 26.3719C27.266 26.3719 25.4061 25.3792 23.1263 25.3792C19.7839 25.3792 19.6157 27.4767 19.6157 28.0053C19.6157 30.8893 27.1335 31.9943 27.1335 38.7496C27.1335 44.0644 23.7626 47.4867 19.2174 47.4867C13.7631 47.4867 10.9739 44.0922 10.9739 44.0922L12.4343 39.267C12.4343 39.267 15.3014 41.7285 17.7207 41.7285C19.3016 41.7285 19.9446 40.4839 19.9446 39.5744C19.9446 35.8125 13.7769 35.6447 13.7769 29.463C13.7769 24.2602 17.5113 19.2253 25.0494 19.2253C27.954 19.2253 29.3889 20.0573 29.3889 20.0573Z" fill="white"/>
</svg>`;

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
    if (!container || !canvas) return;

    // Check WebGL availability
    function checkWebGL() {
      try {
        const testCanvas = document.createElement("canvas");
        return !!(
          window.WebGLRenderingContext &&
          (testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl"))
        );
      } catch {
        return false;
      }
    }

    if (!checkWebGL()) {
      setTimeout(() => setHasWebGLFallback(true), 0);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: window.innerWidth >= 768,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setTimeout(() => setHasWebGLFallback(true), 0);
      return;
    }

    function getWrapDimensions() {
      const w = container ? container.clientWidth : 0;
      const h = container ? container.clientHeight : 0;
      return {
        width: w > 50 ? w : 400,
        height: h > 50 ? h : 460,
      };
    }

    let { width, height } = getWrapDimensions();

    const isMobileViewport = window.innerWidth < 768;
    const dpr = isMobileViewport ? 0.9 : Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setSize(width, height);
    renderer.setPixelRatio(dpr);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 1000);

    // Framing settings: Center the Shopify 3D model cleanly on both desktop and mobile viewports
    function getResponsiveSettings() {
      const w = typeof window !== "undefined" ? window.innerWidth : 1440;
      if (w <= 479) {
        return { cameraZ: 90, cameraY: -0.5, logoY: -0.5, scale: 0.64 };
      } else if (w <= 767) {
        return { cameraZ: 92, cameraY: -0.8, logoY: -1.0, scale: 0.68 };
      } else if (w <= 991) {
        return { cameraZ: 96, cameraY: -1.2, logoY: -1.5, scale: 0.70 };
      } else {
        return { cameraZ: 106, cameraY: -2.0, logoY: -3.0, scale: 0.58 * 1.18 };
      }
    }

    let config = getResponsiveSettings();
    camera.position.set(0, 0, config.cameraZ);
    camera.lookAt(0, config.cameraY, 0);

    // Shopify Logo Group
    const logoGroup = new THREE.Group();
    const initialRotX = 0.04;
    const initialRotY = -0.28;
    logoGroup.position.set(0, config.logoY, 0);
    logoGroup.rotation.set(initialRotX, initialRotY, 0);
    scene.add(logoGroup);

    // Studio lighting for crisp Shopify bag volume (leaner light count on mobile WebGL)
    const ambientLight = new THREE.AmbientLight(0xffffff, isMobileViewport ? 1.15 : 1.05);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(18, 40, 35);
    scene.add(keyLight);

    if (!isMobileViewport) {
      const fillLight = new THREE.DirectionalLight(0xffffff, 0.65);
      fillLight.position.set(-25, 18, 25);
      scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight(0xffffff, 0.40);
      rimLight.position.set(0, 45, -20);
      scene.add(rimLight);
    }

    // Autonomous Floating & Rotation State (Non-Interactive, Clean Levitation without Ground Shadow)
    let currentRotationY = initialRotY;

    // Parse and build true 3D extruded geometry
    const loader = new SVGLoader();
    const parsed = loader.parse(EMBEDDED_SHOPIFY_SVG);

    parsed.paths.forEach((p) => {
      const shapes = p.toShapes();
      const hex = p.color.getHexString().toLowerCase();

      shapes.forEach((shape) => {
        let extrudeDepth = 12.0;
        let bevelSize = 0.8;
        let bevelThickness = 0.9;

        // Vivid, Bright & Authentic Brand Colors (non-neon, healthy brand green)
        let matFront: THREE.MeshLambertMaterial;
        let matSide: THREE.MeshLambertMaterial;

        if (hex === "5e8e3e") {
          // Authentic Dark Green side fold
          extrudeDepth = 12.2;
          bevelSize = 0.6;
          bevelThickness = 0.8;
          matFront = new THREE.MeshLambertMaterial({ color: 0x5E8E3E });
          matSide = new THREE.MeshLambertMaterial({ color: 0x48702C });
        } else if (hex === "ffffff") {
          // Authentic Crisp Embossed White 'S' emblem
          extrudeDepth = 2.5;
          bevelSize = 0.35;
          bevelThickness = 0.45;
          matFront = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
          matSide = new THREE.MeshLambertMaterial({ color: 0xEEEEEE });
        } else {
          // Authentic Shopify Vibrant Green body (matte, well-lit, non-dark)
          matFront = new THREE.MeshLambertMaterial({ color: 0x95BF46 });
          matSide = new THREE.MeshLambertMaterial({ color: 0x7CA836 });
        }

        const geom = new THREE.ExtrudeGeometry(shape, {
          depth: extrudeDepth,
          bevelEnabled: !isMobileViewport,
          bevelSegments: isMobileViewport ? 0 : 3,
          curveSegments: isMobileViewport ? 4 : 10,
          steps: 1,
          bevelSize,
          bevelThickness,
        });
        geom.center();

        const mesh = new THREE.Mesh(geom, [matFront, matSide]);
        const s = config.scale;
        mesh.scale.set(s, -s, s);

        if (hex === "ffffff") {
          // Front S emblem
          mesh.position.set(0, 0, 7.0 * s);
          logoGroup.add(mesh);

          // Rear S emblem for 360-degree symmetry
          const backMesh = mesh.clone();
          backMesh.rotation.y = Math.PI;
          backMesh.position.set(0, 0, -7.0 * s);
          logoGroup.add(backMesh);
        } else if (hex === "5e8e3e") {
          mesh.position.set(0, 0, 0.1 * s);
          logoGroup.add(mesh);
        } else {
          mesh.position.set(0, 0, 0);
          logoGroup.add(mesh);
        }
      });
    });

    // Set container to default non-interactable cursor
    if (container) {
      container.style.cursor = "default";
      container.style.userSelect = "none";
    }

    function onResize() {
      if (!container || !renderer) return;
      const dims = getWrapDimensions();
      width = dims.width;
      height = dims.height;
      config = getResponsiveSettings();

      camera.aspect = width / height;
      camera.position.z = config.cameraZ;
      camera.lookAt(0, config.cameraY, 0);
      camera.updateProjectionMatrix();

      logoGroup.position.y = config.logoY;
      logoGroup.children.forEach((child) => {
        if (child instanceof THREE.Mesh) {
          const s = config.scale;
          const signX = child.scale.x < 0 ? -1 : 1;
          const signZ = child.scale.z < 0 ? -1 : 1;
          child.scale.set(signX * s, -s, signZ * s);
        }
      });

      renderer.setSize(width, height);
      renderer.setPixelRatio(window.innerWidth < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    }

    window.addEventListener("resize", onResize);

    // Entrance Animation State (immediately visible 3D Shopify model smoothly blooms & rotates via native RAF ease)
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const entranceStart = performance.now();
    const entranceDurationMs = 700;
    const entranceState = {
      scale: prefersReducedMotion ? 1 : 0.96,
      spinOffset: prefersReducedMotion ? 0 : -Math.PI * 0.25,
      yOffset: prefersReducedMotion ? 0 : -2,
    };

    // Continuous Autonomous Floating & Subtle Bobbing Animation (adaptive frame budget + offscreen pause)
    let animId = 0;
    let cooldownTimer = 0;
    let isVisible = true;
    let isDestroyed = false;
    let lastTime = entranceStart;
    let lastRenderAt = 0;
    let signaledReady = false;
    let slowFrames = 0;

    function queueNextFrame(waitMs = 0) {
      if (isDestroyed || !isVisible) return;
      if (waitMs > 0) {
        cooldownTimer = window.setTimeout(() => {
          if (!isDestroyed && isVisible) {
            animId = requestAnimationFrame(animate);
          }
        }, waitMs);
      } else {
        animId = requestAnimationFrame(animate);
      }
    }

    function animate(now: number) {
      if (isDestroyed || !isVisible) return;

      // Cap mobile hardware frame rate cleanly at ~30fps to save CPU/battery
      if (isMobileViewport && lastRenderAt > 0 && now - lastRenderAt < 30) {
        queueNextFrame();
        return;
      }

      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      lastRenderAt = now;

      if (!prefersReducedMotion) {
        const progress = Math.min(1, (now - entranceStart) / entranceDurationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        entranceState.scale = 0.96 + (1 - 0.96) * eased;
        entranceState.spinOffset = -Math.PI * 0.25 * (1 - eased);
        entranceState.yOffset = -2 * (1 - eased);
      }

      // 1. Continuous smooth rotation around Y axis + entrance spin offset
      currentRotationY += 0.45 * delta;
      logoGroup.rotation.y = currentRotationY + entranceState.spinOffset;

      // 2. Continuous vertical sinusoidal bobbing + entrance Y offset
      const floatCycle = now * 0.0018;
      const bobOffset = Math.sin(floatCycle) * 3.6 * config.scale;
      logoGroup.position.y = config.logoY + entranceState.yOffset + bobOffset * entranceState.scale;

      // 3. Dynamic entrance scale
      const currentScale = Math.max(0, entranceState.scale);
      logoGroup.scale.set(currentScale, currentScale, currentScale);

      // 4. Subtle organic floating pitch & roll oscillation
      const floatTiltX = initialRotX + Math.sin(now * 0.0012) * 0.035;
      const floatRollZ = Math.cos(now * 0.0010) * 0.025;
      logoGroup.rotation.x = floatTiltX;
      logoGroup.rotation.z = floatRollZ;

      const t0 = performance.now();
      renderer.render(scene, camera);
      const renderCostMs = performance.now() - t0;

      if (!signaledReady) {
        signaledReady = true;
        onReadyRef.current?.();
      }

      // If device software-rasterizes WebGL (>28ms/frame), ease cadence so main-thread input stays responsive
      if (renderCostMs > 28) {
        slowFrames += 1;
        if (slowFrames >= 3 && renderer.getPixelRatio() > 0.7) {
          renderer.setPixelRatio(0.7);
        }
        queueNextFrame(Math.min(420, Math.round(renderCostMs * 5)));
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

    animId = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      isDestroyed = true;
      io?.disconnect();
      if (animId) cancelAnimationFrame(animId);
      if (cooldownTimer) window.clearTimeout(cooldownTimer);
      window.removeEventListener("resize", onResize);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, []);

  if (hasWebGLFallback) {
    return (
      <div
        className="hero__3d-fallback"
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 10,
        }}
      >
        <Image
          src="/images/brand/shopify-hero-logo.png"
          alt="Shopify Partner"
          title="Shopify Partner"
          width={280}
          height={320}
          priority
          style={{ objectFit: "contain" }}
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
        filter: "drop-shadow(0 28px 38px rgba(0, 0, 0, 0.95)) drop-shadow(0 12px 18px rgba(0, 0, 0, 0.9))",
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
