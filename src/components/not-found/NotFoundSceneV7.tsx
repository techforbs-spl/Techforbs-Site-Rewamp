"use client";

import React, { useEffect, useRef, useState } from "react";
import "@/styles/not-found.css";
import Link from "next/link";

export default function NotFoundSceneV7() {
  const cubeRef = useRef<HTMLDivElement>(null);
  const [boostSpin, setBoostSpin] = useState(0);

  useEffect(() => {
    const cube = cubeRef.current;
    if (!cube) return;

    let rafId = 0;
    let targetRx = -18;
    let targetRy = 28;
    let currentRx = -18;
    let currentRy = 28;

    const loop = () => {
      currentRx += (targetRx - currentRx) * 0.08;
      currentRy += (targetRy - currentRy) * 0.08;
      cube.style.transform = `rotateX(${currentRx.toFixed(2)}deg) rotateY(${currentRy.toFixed(2)}deg)`;
      rafId = window.requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      targetRy = 28 + nx * 130 + boostSpin * 180;
      targetRx = -18 - ny * 90;
    };

    targetRy = 28 + boostSpin * 180;

    rafId = window.requestAnimationFrame(loop);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, [boostSpin]);

  return (
    <section className="tf-404v7" aria-label="404 Page Not Found — 3D Glass Prism">
      <div className="tf-404v7__glow" aria-hidden="true" />

      <div className="tf-404v7__center">
        <span className="tf-404v7__badge">DIMENSIONAL MISS · 404</span>

        <div className="tf-404v7__stage" aria-label="404">
          <span className="tf-404v7__digit">4</span>

          {/* Interactive 3D Rotating Glass Cube Housing TechForbs Emblem */}
          <button
            type="button"
            onClick={() => setBoostSpin((s) => s + 1)}
            className="tf-404v7__cube-scene"
            title="Click to spin 3D prism"
            aria-label="Interactive 3D prism cube, click to spin"
          >
            <div ref={cubeRef} className="tf-404v7__cube">
              <div className="tf-404v7__face tf-404v7__face--front">0</div>
              <div className="tf-404v7__face tf-404v7__face--back">404</div>
              <div className="tf-404v7__face tf-404v7__face--right">?</div>
              <div className="tf-404v7__face tf-404v7__face--left">∅</div>
              <div className="tf-404v7__face tf-404v7__face--top" />
              <div className="tf-404v7__face tf-404v7__face--bottom" />
              <img
                src="/images/footer-3d/techforbs-3d.png"
                alt="TechForbs 3D Prism Emblem"
                title="TechForbs 3D Prism Emblem"
                width={52}
                height={52}
                className="tf-404v7__core-emblem"
              />
            </div>
          </button>

          <span className="tf-404v7__digit">4</span>
        </div>

        <h1 className="tf-404v7__headline">Wrong coordinate.</h1>

        <Link href="/" className="tf-404v7__cta">
          <span>Return Home</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </Link>

        <span className="tf-404v7__hint">Move pointer to tilt · Click prism to spin</span>
      </div>
    </section>
  );
}
