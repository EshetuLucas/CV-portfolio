"use client";

/**
 * LoadingScreen — elegant intro animation that reveals the site.
 * Animates the name character by character, then fades out.
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAME = "Eshetu Lukas";

export default function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Dismiss after 2.2s
    const t = setTimeout(() => setDone(true), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "#050508",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "1.5rem",
          }}
        >
          {/* Name reveal */}
          <div
            style={{
              fontSize: "clamp(2rem, 6vw, 4rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              fontFamily: "var(--font-inter)",
              display: "flex",
              gap: "0.05em",
              overflow: "hidden",
            }}
          >
            {NAME.split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.4 + i * 0.04,
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={
                  char === " "
                    ? { display: "inline-block", width: "0.3em" }
                    : {
                        background:
                          i < 6
                            ? "linear-gradient(135deg, #4f8ef7, #8b5cf6)"
                            : "linear-gradient(135deg, #f0f0f8, #9090a8)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }
                }
              >
                {char}
              </motion.span>
            ))}
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.6 }}
            style={{
              fontSize: "0.85rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#5a5a70",
              fontFamily: "var(--font-mono)",
            }}
          >
            Senior Mobile Engineer
          </motion.p>

          {/* Progress bar */}
          <motion.div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              height: 2,
              background:
                "linear-gradient(90deg, #4f8ef7, #8b5cf6, #22d3ee)",
              originX: 0,
            }}
            initial={{ scaleX: 0, width: "100%" }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
