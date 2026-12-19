"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SITE, mailto } from "@/lib/site";

/* ────────────────────────────────────────────────────────────────────────
   Aarohi Haute Couture — Split-Screen Atelier & Private Styling Section
   Interactive 3-drape split experience with pointer parallax,
   scroll-triggered reveal, and floating concierge booking card.
   ──────────────────────────────────────────────────────────────────────── */

const LEFT_IMAGE = "/sarees/midnight-zardozi.webp";
const RIGHT_IMAGE = "/sarees/lavender.webp";
const CARD_IMAGE = "/sarees/emerald-green.webp";
const FALLBACK_IMAGE = "/sarees/rani-pink.webp";

export default function ContactSplitSection() {
  const rootRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const [isInView, setIsInView] = useState(false);

  // Trigger animations when user scrolls into view
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const root = rootRef.current;
    if (!root) return;

    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = requestAnimationFrame(() => {
      const bounds = root.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;

      root.style.setProperty("--mouse-x", x.toFixed(3));
      root.style.setProperty("--mouse-y", y.toFixed(3));
    });
  };

  const resetPointer = () => {
    const root = rootRef.current;
    if (!root) return;

    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = requestAnimationFrame(() => {
      root.style.setProperty("--mouse-x", "0");
      root.style.setProperty("--mouse-y", "0");
    });
  };

  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = event.currentTarget;
    if (!target.src.includes(encodeURIComponent(FALLBACK_IMAGE)) && !target.src.includes("Bougainvillea")) {
      target.src = FALLBACK_IMAGE;
    }
  };

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <section
      id="private-styling"
      ref={rootRef}
      className={`va-root ${isInView ? "va-active" : ""}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .va-root {
              --mouse-x: 0;
              --mouse-y: 0;
              position: relative;
              width: 100%;
              height: 100svh;
              min-height: 640px;
              overflow: hidden;
              background: #FBF7F0;
              color: #1E0409;
              font-family: var(--font-inter), 'Inter', sans-serif;
              isolation: isolate;
              user-select: none;
            }

            .va-root * {
              box-sizing: border-box;
            }

            .va-root a {
              text-decoration: none;
              color: inherit;
            }

            .va-root button {
              font-family: inherit;
              color: inherit;
            }

            /* ── Base Textured Offwhite Backdrop ────────────────────────── */
            .va-bg-parchment {
              position: absolute;
              inset: 0;
              width: 100%;
              height: 100%;
              pointer-events: none;
              z-index: 0;
            }

            /* ── Split-Screen Structure ─────────────────────────────────── */
            .va-panels {
              position: absolute;
              inset: 0;
              display: grid;
              grid-template-columns: 50% 50%;
              z-index: 2;
              pointer-events: none;
            }

            .va-panel {
              position: relative;
              min-width: 0;
              height: 100%;
              display: flex;
              align-items: center;
              padding: clamp(132px, 19vh, 168px) clamp(24px, 3.5vw, 60px) clamp(75px, 11vh, 95px);
            }

            /* ── Left Panel Reveal ──────────────────────────────────────── */
            .va-panel-left {
              justify-content: flex-end;
              padding-right: clamp(80px, 9.5vw, 150px);
              clip-path: inset(0 100% 0 0);
            }

            .va-active .va-panel-left {
              animation: va-reveal-left 1.3s cubic-bezier(0.77, 0, 0.18, 1) 80ms forwards;
            }

            @keyframes va-reveal-left {
              to {
                clip-path: inset(0 0 0 0);
              }
            }

            /* ── Right Panel Reveal ─────────────────────────────────────── */
            .va-panel-right {
              justify-content: flex-start;
              padding-left: clamp(80px, 9.5vw, 150px);
              clip-path: inset(0 0 0 100%);
            }

            .va-active .va-panel-right {
              animation: va-reveal-right 1.3s cubic-bezier(0.77, 0, 0.18, 1) 80ms forwards;
            }

            @keyframes va-reveal-right {
              to {
                clip-path: inset(0 0 0 0);
              }
            }

            /* ── Framed Portrait Saree Panels ───────────────────────────── */
            .va-portrait-frame {
              position: relative;
              width: 70%;
              max-width: 400px;
              height: 100%;
              max-height: 490px;
              border-radius: clamp(20px, 2vw, 32px);
              overflow: hidden;
              background: #F4ECE1;
              border: 1.5px solid rgba(212, 175, 55, 0.4);
              box-shadow:
                0 22px 60px rgba(30, 4, 9, 0.16),
                0 6px 18px rgba(30, 4, 9, 0.08);
              pointer-events: auto;
              will-change: transform;
            }

            .va-portrait-frame::after {
              content: "";
              position: absolute;
              inset: 0;
              border-radius: inherit;
              pointer-events: none;
              background: linear-gradient(
                180deg,
                rgba(255, 255, 255, 0.12) 0%,
                transparent 40%,
                rgba(30, 4, 9, 0.15) 100%
              );
            }

            .va-panel-image {
              width: 100%;
              height: 100%;
              display: block;
              object-fit: cover;
              object-position: center 25%;
              will-change: transform;
            }

            .va-panel-left .va-portrait-frame {
              transform: translate3d(calc(var(--mouse-x) * -8px), calc(var(--mouse-y) * -6px), 0);
              opacity: 0;
            }

            .va-active .va-panel-left .va-portrait-frame {
              animation: va-image-left 1.8s cubic-bezier(0.16, 1, 0.3, 1) 120ms forwards;
            }

            @keyframes va-image-left {
              from {
                filter: blur(8px);
                opacity: 0;
                transform: translate3d(calc(var(--mouse-x) * -8px), calc(var(--mouse-y) * -6px), 0) scale(1.08);
              }
              to {
                filter: blur(0);
                opacity: 1;
                transform: translate3d(calc(var(--mouse-x) * -8px), calc(var(--mouse-y) * -6px), 0) scale(1);
              }
            }

            .va-panel-right .va-portrait-frame {
              transform: translate3d(calc(var(--mouse-x) * 9px), calc(var(--mouse-y) * 7px), 0);
              opacity: 0;
            }

            .va-active .va-panel-right .va-portrait-frame {
              animation: va-image-right 1.8s cubic-bezier(0.16, 1, 0.3, 1) 120ms forwards;
            }

            @keyframes va-image-right {
              from {
                filter: blur(8px);
                opacity: 0;
                transform: translate3d(calc(var(--mouse-x) * 9px), calc(var(--mouse-y) * 7px), 0) scale(1.08);
              }
              to {
                filter: blur(0);
                opacity: 1;
                transform: translate3d(calc(var(--mouse-x) * 9px), calc(var(--mouse-y) * 7px), 0) scale(1);
              }
            }

            /* ── Center Divider Line ────────────────────────────────────── */
            .va-center-line {
              position: absolute;
              top: 0;
              bottom: 0;
              left: 50%;
              z-index: 7;
              width: 1px;
              background: rgba(30, 4, 9, 0.15);
              transform: scaleY(0);
              transform-origin: top;
            }

            .va-active .va-center-line {
              animation: va-scale-line 1.2s cubic-bezier(0.16, 1, 0.3, 1) 700ms forwards;
            }

            @keyframes va-scale-line {
              to {
                transform: scaleY(1);
              }
            }

            /* ── Large Panel Title (Luxury Royal Cormorant Garamond Serif) ──── */
            .va-title {
              position: absolute;
              z-index: 18;
              margin: 0;
              color: #4A0E17;
              font-family: var(--font-cinzel), 'Cinzel', Georgia, serif;
              font-size: clamp(28px, 2.7vw, 42px);
              font-weight: 500;
              line-height: 1.1;
              letter-spacing: 0.04em;
              white-space: nowrap;
              opacity: 0;
              pointer-events: none;
              text-align: center;
              left: 50%;
              text-shadow: 0 2px 20px rgba(255, 255, 255, 0.95);
            }

            .va-title-italic {
              font-family: var(--font-cormorant), 'Cormorant Garamond', Georgia, serif;
              font-style: italic;
              font-weight: 400;
              color: #8B1E3F;
            }

            .va-title-left {
              top: clamp(88px, 12.8vh, 108px);
              transform: translate(-50%, 16px);
            }

            .va-active .va-title-left {
              animation: va-title-top-in 1s cubic-bezier(0.16, 1, 0.3, 1) 750ms forwards;
            }

            @keyframes va-title-top-in {
              to {
                opacity: 1;
                transform: translate(-50%, 0);
              }
            }

            /* ── Center Floating Card Area ──────────────────────────────── */
            .va-card-area {
              position: absolute;
              left: 50%;
              top: 48.5%;
              z-index: 15;
              width: clamp(155px, 13vw, 205px);
              transform: translate(-50%, -50%);
              display: flex;
              flex-direction: column;
              align-items: center;
              cursor: pointer;
            }

            .va-card-wrap {
              position: relative;
              width: 100%;
              aspect-ratio: 1 / 1.08;
              overflow: hidden;
              border-radius: clamp(20px, 1.8vw, 30px);
              background: #F4ECE1;
              border: 1.5px solid rgba(212, 175, 55, 0.45);
              box-shadow:
                0 24px 60px rgba(30, 4, 9, 0.2),
                0 6px 18px rgba(30, 4, 9, 0.1);
              opacity: 0;
              transform: translateY(45px) scale(0.9);
            }

            .va-active .va-card-wrap {
              animation: va-card-in 1.1s cubic-bezier(0.16, 1, 0.3, 1) 950ms forwards;
            }

            @keyframes va-card-in {
              to {
                opacity: 1;
                transform: translateY(0) scale(1);
              }
            }

            .va-card-wrap::after {
              content: "";
              position: absolute;
              inset: 0;
              z-index: 2;
              border-radius: inherit;
              pointer-events: none;
              background: linear-gradient(
                130deg,
                rgba(255, 255, 255, 0.2),
                transparent 38%,
                rgba(30, 4, 9, 0.12)
              );
            }

            .va-card-image {
              width: 100%;
              height: 100%;
              display: block;
              object-fit: cover;
              object-position: center 25%;
              transform: scale(1.02);
              transition: transform 1.1s cubic-bezier(0.16, 1, 0.3, 1);
            }

            .va-card-area:hover .va-card-image {
              transform: scale(1.095);
            }

            .va-explore {
              width: fit-content;
              margin: 12px auto 0;
              display: flex;
              align-items: center;
              gap: 6px;
              color: #4A0E17;
              font-size: clamp(10px, 0.9vw, 13px);
              font-weight: 600;
              line-height: 1;
              letter-spacing: 0.22em;
              text-transform: uppercase;
              opacity: 0;
              transform: translateY(14px);
            }

            .va-active .va-explore {
              animation: va-explore-in 850ms cubic-bezier(0.16, 1, 0.3, 1) 1.25s forwards;
            }

            @keyframes va-explore-in {
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }

            .va-explore-arrow {
              font-size: 0.76em;
              display: inline-block;
              color: #4A0E17;
              transition: transform 400ms cubic-bezier(0.16, 1, 0.3, 1);
            }

            .va-card-area:hover .va-explore-arrow {
              transform: translate(3px, -3px);
            }

            /* ── Bottom Left Link ───────────────────────────────────────── */
            .va-bottom-left {
              position: absolute;
              left: clamp(22px, 2.5vw, 42px);
              bottom: clamp(18px, 2.6vh, 32px);
              z-index: 16;
              color: #1E0409;
              font-family: var(--font-inter), 'Inter', sans-serif;
              font-size: clamp(9px, 0.72vw, 11px);
              font-weight: 600;
              line-height: 1;
              letter-spacing: 0.22em;
              text-transform: uppercase;
              opacity: 0;
              transform: translateY(13px);
              transition: color 200ms ease;
            }

            .va-active .va-bottom-left {
              animation: va-bottom-in 800ms cubic-bezier(0.16, 1, 0.3, 1) 1.2s forwards;
            }

            .va-bottom-left:hover {
              color: #8B1E3F;
            }

            /* ── Bottom Right Controls ──────────────────────────────────── */
            .va-bottom-right {
              position: absolute;
              right: clamp(22px, 2.5vw, 42px);
              bottom: clamp(18px, 2.6vh, 32px);
              z-index: 16;
              display: flex;
              align-items: center;
              gap: 10px;
              color: #1E0409;
              font-family: var(--font-inter), 'Inter', sans-serif;
              font-size: clamp(9px, 0.72vw, 11px);
              font-weight: 600;
              line-height: 1;
              letter-spacing: 0.2em;
              text-transform: uppercase;
              opacity: 0;
              transform: translateY(13px);
            }

            .va-active .va-bottom-right {
              animation: va-bottom-in 800ms cubic-bezier(0.16, 1, 0.3, 1) 1.22s forwards;
            }

            @keyframes va-bottom-in {
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }

            /* ── Tablet Responsive Rules ────────────────────────────────── */
            @media (max-width: 900px) {
              .va-title {
                font-size: clamp(24px, 4vw, 34px);
              }
              .va-card-area {
                width: clamp(140px, 18vw, 180px);
              }
            }

            /* ── Mobile Responsive Rules ────────────────────────────────── */
            @media (max-width: 768px) {
              .va-root {
                min-height: 580px;
              }

              .va-panels {
                top: 72px;
                bottom: 34px;
                grid-template-columns: 1fr;
                grid-template-rows: 50% 50%;
              }

              .va-panel-left,
              .va-panel-right {
                clip-path: none !important;
                animation: none !important;
                padding: 20px 14px;
              }

              .va-portrait-frame {
                width: 90%;
                height: 85%;
                border-radius: 16px;
              }

              .va-center-line {
                top: calc(50% + 19px);
                left: 0;
                right: 0;
                bottom: auto;
                width: 100%;
                height: 1px;
                transform: scaleX(0);
                transform-origin: left;
              }

              .va-active .va-center-line {
                animation: va-scale-line-mobile 1.2s cubic-bezier(0.16, 1, 0.3, 1) 700ms forwards;
              }

              @keyframes va-scale-line-mobile {
                to {
                  transform: scaleX(1);
                }
              }

              .va-title {
                font-size: clamp(22px, 6vw, 32px);
              }

              .va-title-left {
                top: 24px;
              }

              .va-card-area {
                top: calc(50% + 19px);
                width: clamp(140px, 38vw, 185px);
              }

              /* The label lands on the lower photo here, so give it a backing */
              .va-explore {
                padding: 5px 12px;
                white-space: nowrap;
                border-radius: 999px;
                background: rgba(251, 247, 240, 0.94);
                box-shadow: 0 4px 14px rgba(30, 4, 9, 0.12);
              }

              .va-bottom-left {
                left: 14px;
                bottom: 12px;
                font-size: 8.5px;
                letter-spacing: 0.12em;
              }

              .va-bottom-right {
                right: 14px;
                bottom: 12px;
                font-size: 8.5px;
                gap: 6px;
                letter-spacing: 0.12em;
              }
            }
          `,
        }}
      />

      {/* 1. Base Textured Offwhite Backdrop */}
      <div className="va-bg-parchment" aria-hidden="true">
        <Image
          src="/corridor/bg-parchment.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* 2. Left & Right Framed Portrait Saree Panels */}
      <div className="va-panels">
        {/* Left Panel: Candlelit Heritage Saree */}
        <section className="va-panel va-panel-left" aria-label="Atelier Heritage Collection">
          <div className="va-portrait-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={LEFT_IMAGE}
              alt="Portrait of model in black floral zardozi silk saree"
              className="va-panel-image"
              onError={handleImageError}
              loading="lazy"
            />
          </div>
        </section>

        {/* Right Panel: Golden-Hour Lavender Courtyard */}
        <section className="va-panel va-panel-right" aria-label="Atelier Lavender Collection">
          <div className="va-portrait-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={RIGHT_IMAGE}
              alt="Portrait of model in lavender floral courtyard saree"
              className="va-panel-image"
              onError={handleImageError}
              loading="lazy"
            />
          </div>
        </section>
      </div>

      {/* 3. Center Animated Scale Divider */}
      <div className="va-center-line" aria-hidden="true" />

      {/* 5. Large Panel Editorial Title */}
      <h2 className="va-title va-title-left">
        Private <span className="va-title-italic">Styling</span>
      </h2>

      {/* 6. Center Floating Concierge Card with Green Drape */}
      <a
        href={mailto("Private styling appointment")}
        className="va-card-area"
        aria-label="Book a private styling consultation"
      >
        <div className="va-card-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={CARD_IMAGE}
            alt="Aarohi emerald heritage model drape"
            className="va-card-image"
            onError={handleImageError}
            loading="lazy"
          />
        </div>

        <div className="va-explore">
          Book Appointment
          <span className="va-explore-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
      </a>

      {/* 8. Bottom Left Flagship Locations */}
      <a href="#contact" className="va-bottom-left">
        Flagship: Kolkata · New Delhi
      </a>

      {/* 9. Bottom Right Concierge Phone */}
      <div className="va-bottom-right">
        <a href={`tel:${SITE.phone.tel}`}>Call {SITE.phone.display}</a>
      </div>
    </section>
  );
}
