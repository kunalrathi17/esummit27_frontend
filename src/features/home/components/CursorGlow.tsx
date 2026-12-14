"use client";

import { useEffect, useRef } from "react";
import styles from "./HomePage.module.css";

export function CursorGlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    let points: { x: number; y: number; born: number }[] = [];
    let frame = 0;
    let lastPointer: { x: number; y: number } | null = null;

    function resize() {
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      canvas!.width = window.innerWidth * ratio;
      canvas!.height = window.innerHeight * ratio;
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function draw(now: number) {
      context!.clearRect(0, 0, window.innerWidth, window.innerHeight);
      points = points.filter((point) => now - point.born < 520);
      for (const point of points) {
        const life = 1 - (now - point.born) / 520;
        const radius = 12 + life * 22;
        const glow = context!.createRadialGradient(point.x, point.y, 0, point.x, point.y, radius);
        glow.addColorStop(0, `rgba(255, 218, 151, ${life * 0.17})`);
        glow.addColorStop(0.3, `rgba(215, 141, 69, ${life * 0.08})`);
        glow.addColorStop(1, "rgba(215, 141, 69, 0)");
        context!.fillStyle = glow;
        context!.fillRect(point.x - radius, point.y - radius, radius * 2, radius * 2);
      }
      frame = points.length ? requestAnimationFrame(draw) : 0;
    }

    function addPoint(x: number, y: number) {
      if (motion.matches || !finePointer.matches) return;
      points.push({ x, y, born: performance.now() });
      if (points.length > 24) points.shift();
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function move(event: PointerEvent) {
      lastPointer = { x: event.clientX, y: event.clientY };
      addPoint(event.clientX, event.clientY);
    }

    function wheel() {
      if (lastPointer) addPoint(lastPointer.x, lastPointer.y);
    }

    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      points = [];
      context!.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("wheel", wheel, { passive: true });
    motion.addEventListener("change", clear);
    return () => {
      clear();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("wheel", wheel);
      motion.removeEventListener("change", clear);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.cursorGlow} aria-hidden="true" />;
}
