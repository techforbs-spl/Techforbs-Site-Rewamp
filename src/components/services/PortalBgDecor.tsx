import React from "react";
import CircuitMarqueeSvg from "@/components/ui/CircuitMarqueeSvg";

/**
 * Shared architectural circuit-line SVG backdrop used on Service Portal, About, and Hire pages.
 */
export default function PortalBgDecor({ mirror = false }: { mirror?: boolean }) {
  return (
    <div
      className={`tf-portal-bg-decor${mirror ? " tf-portal-bg-decor--right" : ""}`}
      aria-hidden="true"
    >
      <CircuitMarqueeSvg variant="portal" />
    </div>
  );
}
