"use client";
import { useState, useEffect } from "react";

type MousePosition = { x: number; y: number };

/**
 * Tracks normalized mouse position (0–1) across the viewport.
 * Used for cursor-reactive 3D effects and parallax.
 */
export function useMousePosition(): MousePosition {
  const [position, setPosition] = useState<MousePosition>({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return position;
}
