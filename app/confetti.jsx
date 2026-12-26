"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

function getViewportDimensions() {
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
}

export default function Confetti() {
  const [dimensions, setDimensions] = useState(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let cancelled = false;
    const start = () => {
      if (!cancelled) {
        setDimensions(getViewportDimensions());
      }
    };

    // Defer o carregamento do confete para não competir com a primeira pintura.
    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(start, { timeout: 1500 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }

    const timeoutId = setTimeout(start, 200);
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, []);

  const active = dimensions !== null && !finished;

  useEffect(() => {
    if (!active) {
      return;
    }

    const updateDimensions = () => setDimensions(getViewportDimensions());
    window.addEventListener("resize", updateDimensions, { passive: true });
    return () => window.removeEventListener("resize", updateDimensions);
  }, [active]);

  if (!active) {
    return null;
  }

  const numberOfPieces = Math.min(
    400,
    Math.max(80, Math.round((dimensions.width * dimensions.height) / 3000)),
  );

  return (
    <ReactConfetti
      width={dimensions.width}
      height={dimensions.height}
      numberOfPieces={numberOfPieces}
      recycle={false}
      onConfettiComplete={() => setFinished(true)}
    />
  );
}
