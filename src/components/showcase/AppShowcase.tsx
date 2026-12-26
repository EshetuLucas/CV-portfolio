"use client";

/**
 * Two 3D phones running through the apps, with each app's own screens moving
 * inside them. Without WebGL the current screen is shown as a plain picture.
 */

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { projects, showcase } from "@/lib/data";

const CHANGE_EVERY = 6500;
const VIDEO_FOR = 16000; // a video needs longer; next time round it carries on

type Scene = { show: (i: number) => void; stop: () => void };

export default function AppShowcase() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);
  const [active, setActive] = useState(0);
  const [state, setState] = useState<"loading" | "on" | "off">("loading");
  // Picking an app stops the tour.
  const [touring, setTouring] = useState(true);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    let gone = false;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) setTouring(false);
    import("./scene")
      .then(async ({ startShowcase }) => {
        if (gone || !canvas.current) return;
        const s = startShowcase(canvas.current, showcase, calm);
        scene.current = s;
        await s.ready;
        if (!gone) setState("on");
      })
      .catch(() => {
        scene.current?.stop();
        scene.current = null;
        if (!gone) setState("off");
      });
    return () => {
      gone = true;
      scene.current?.stop();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    scene.current?.show(active);
  }, [active, state]);

  useEffect(() => {
    if (!touring || held || state === "loading") return;
    const id = setInterval(
      () => {
        if (!document.hidden) setActive((i) => (i + 1) % showcase.length);
      },
      showcase[active].video && state === "on" ? VIDEO_FOR : CHANGE_EVERY
    );
    return () => clearInterval(id);
  }, [touring, held, state, active]);

  const app = showcase[active];
  const url = projects.find((p) => p.name === app.name)?.url;

  return (
    <div
      className="showcase"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="showcase-stage" role="img" aria-label={`${app.name} running on a phone`}>
        <div className="showcase-glow" style={{ background: app.color }} />
        {state === "off" ? (
          <div className="showcase-flat">
            <Image src={app.screens[0]} alt="" fill sizes="260px" style={{ objectFit: "cover" }} />
          </div>
        ) : (
          <canvas ref={canvas} style={{ opacity: state === "on" ? 1 : 0 }} />
        )}
      </div>

      <div className="showcase-caption">
        <strong>{app.name}</strong>
        <span>{app.line}</span>
        {url && (
          <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${app.name}`}>
            View app ↗
          </a>
        )}
      </div>

      <div className="showcase-picker" role="group" aria-label="Choose an app">
        {showcase.map((a, i) => (
          <button
            key={a.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setTouring(false);
              setActive(i);
            }}
          >
            {a.name}
          </button>
        ))}
      </div>
    </div>
  );
}
