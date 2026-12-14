"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type TransitionEvent } from "react";
import Link from "next/link";
import styles from "./HomePage.module.css";
import { CursorGlow } from "./CursorGlow";

type ShutterState = "closed" | "opening" | "open";

export default function HomePage() {
  const [shutterState, setShutterState] = useState<ShutterState>("closed");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const shutterAudio = useRef<HTMLAudioElement>(null);
  const homeHeading = useRef<HTMLHeadingElement>(null);
  const startButton = useRef<HTMLButtonElement>(null);
  const fallbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    startButton.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (shutterState === "open") homeHeading.current?.focus();
  }, [shutterState]);

  useEffect(() => {
    if (shutterState === "open") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [shutterState]);

  useEffect(() => {
    if (shutterState === "open") return;
    document.body.dataset.homeShutter = "active";
    return () => { delete document.body.dataset.homeShutter; };
  }, [shutterState]);

  useEffect(() => {
    const audio = shutterAudio.current;
    return () => {
      if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
      audio?.pause();
    };
  }, []);

  function keepFocusInIntro(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab") return;
    const controls = event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)");
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  function openShutter() {
    if (shutterState !== "closed") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShutterState("open");
      return;
    }
    const audio = shutterAudio.current;
    if (soundEnabled && audio) {
      audio.currentTime = 0;
      audio.volume = 0.55;
      // Playback is tied to this user gesture; audio failure must not block entry.
      void audio.play().catch(() => {});
    }
    setShutterState("opening");
    // Complete the reveal if a browser suppresses transitionend.
    fallbackTimer.current = setTimeout(() => setShutterState("open"), 2050);
  }

  function finishOpening(event: TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
    if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
    setShutterState("open");
  }

  return (
    <>
      <CursorGlow />
      <audio ref={shutterAudio} src="/audio/garage-opening.mp3" preload="auto" muted={!soundEnabled} aria-hidden="true" />
      <section className={styles.homePlaceholder} data-state={shutterState} aria-labelledby="home-heading" aria-hidden={shutterState !== "open"} inert={shutterState !== "open"}>
        <p className={styles.eyebrow}>IIIT Nagpur presents</p>
        <h1 id="home-heading" ref={homeHeading} tabIndex={-1}>E-Summit 2K27</h1>
        <p>The home page is taking shape. Explore what is already here.</p>
        <div className={styles.homeLinks}>
          <Link href="/events">Explore events</Link>
          <Link href="/about">About the summit</Link>
        </div>
      </section>

      {shutterState !== "open" && (
        <div className={styles.shutterStage} data-state={shutterState} role="dialog" aria-modal="true" aria-label="Welcome to E-Summit 2K27" onKeyDown={keepFocusInIntro}>
          <div className={styles.shutterViewport}>
            <button
              className={styles.soundToggle}
              type="button"
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? "Mute shutter sound" : "Enable shutter sound"}
              onClick={() => setSoundEnabled((enabled) => !enabled)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M11 5 6 9H3v6h3l5 4V5Z" />
                {soundEnabled ? <path d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" /> : <path d="m16 9 6 6m0-6-6 6" />}
              </svg>
              <span>Sound {soundEnabled ? "on" : "off"}</span>
            </button>
            <div className={styles.roller} aria-hidden="true" />
            <div className={styles.shutter} onTransitionEnd={finishOpening}>
              <div className={styles.shutterTexture} aria-hidden="true" />
              <div className={styles.shutterContent}>
                <h1 className={styles.introTitle}>
                  <span className={styles.welcome}>WELCOME TO</span>
                  <span className={styles.summit}><span className={styles.titleFace}>ESUMMIT</span></span>
                  <span className={styles.year}><span className={styles.titleFace}>2K27</span></span>
                </h1>
                <button
                  autoFocus
                  ref={startButton}
                  className={styles.startButton}
                  type="button"
                  onClick={openShutter}
                  disabled={shutterState === "opening"}
                >
                  GET STARTED
                </button>
              </div>
              <div className={styles.shutterEdge} aria-hidden="true" />
            </div>
            <div className={styles.railLeft} aria-hidden="true" />
            <div className={styles.railRight} aria-hidden="true" />
          </div>
        </div>
      )}
    </>
  );
}
