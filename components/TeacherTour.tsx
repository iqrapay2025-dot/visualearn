"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";
import { prefetchSpeech, speakText, stopSpeaking } from "@/lib/ttsClient";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CloseIcon,
  CompassIcon,
  VolumeIcon,
} from "@/components/Icons";
import styles from "./TeacherTour.module.css";

const TOUR_SEEN_KEY = "visuallearn:tour-seen:v1";
export const START_TOUR_EVENT = "visuallearn:start-tour";

interface TourStep {
  id: string;
  badge: string;
  title: string;
  body: string;
  targetSelector?: string;
  ctaNavigateToStudio?: boolean;
}

const HOME_TARGETS: Array<{ id: string; targetSelector?: string; ctaNavigateToStudio?: boolean }> = [
  { id: "home-welcome" },
  { id: "home-preview", targetSelector: '[data-tour="home-preview"]' },
  { id: "home-make-cards", targetSelector: '[data-tour="home-make-cards"]' },
  { id: "home-next", ctaNavigateToStudio: true },
];

const STUDIO_TARGETS: Array<{ id: string; targetSelector?: string }> = [
  { id: "studio-welcome" },
  { id: "studio-selectors", targetSelector: '[data-tour="studio-selectors"]' },
  { id: "studio-note", targetSelector: '[data-tour="studio-note"]' },
  { id: "studio-template", targetSelector: '[data-tour="studio-template"]' },
  { id: "studio-actions", targetSelector: '[data-tour="studio-actions"]' },
  { id: "studio-results", targetSelector: '[data-tour="studio-results"]' },
];

interface TargetRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

function emptySubscribe() {
  return () => {};
}

export function triggerTeacherTour() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(START_TOUR_EVENT));
  }
}

export function TeacherTour() {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, t } = useLanguage();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [tourOpen, setTourOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [showWelcomePrompt, setShowWelcomePrompt] = useState(false);
  const [targetRect, setTargetRect] = useState<TargetRect | null>(null);
  const [voiceState, setVoiceState] = useState<"idle" | "loading" | "playing">("idle");
  const [viewportWidth, setViewportWidth] = useState(1024);
  const [viewportHeight, setViewportHeight] = useState(800);

  const dialogRef = useRef<HTMLDivElement>(null);

  const steps: TourStep[] = useMemo(() => {
    if (pathname?.startsWith("/studio")) {
      return t.tour.studioSteps.map((s, idx) => ({
        ...STUDIO_TARGETS[idx],
        ...s,
      }));
    }
    return t.tour.homeSteps.map((s, idx) => ({
      ...HOME_TARGETS[idx],
      ...s,
    }));
  }, [pathname, t.tour.homeSteps, t.tour.studioSteps]);

  const currentStep = steps[Math.min(stepIndex, steps.length - 1)] || steps[0];

  const stopSpeech = useCallback(() => {
    stopSpeaking();
    setVoiceState("idle");
  }, []);

  const markSeen = useCallback(() => {
    try {
      window.localStorage.setItem(TOUR_SEEN_KEY, "1");
    } catch {
      // Ignore storage failures
    }
  }, []);

  const startTour = useCallback(
    (startAt = 0) => {
      stopSpeech();
      markSeen();
      setShowWelcomePrompt(false);
      setStepIndex(startAt);
      setTourOpen(true);
    },
    [markSeen, stopSpeech]
  );

  const closeTour = useCallback(() => {
    stopSpeech();
    markSeen();
    setTourOpen(false);
    setTargetRect(null);
  }, [markSeen, stopSpeech]);

  // Show first-visit gentle greeting on Home, or auto-start if URL has ?tour=1
  useEffect(() => {
    if (!mounted) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("tour") === "1") {
      const t = window.setTimeout(() => {
        startTour(0);
      }, 150);
      return () => window.clearTimeout(t);
    }

    if (pathname === "/") {
      let seen = false;
      try {
        seen = Boolean(window.localStorage.getItem(TOUR_SEEN_KEY));
      } catch {
        seen = false;
      }
      if (!seen) {
        const t = window.setTimeout(() => {
          setShowWelcomePrompt(true);
        }, 550);
        return () => window.clearTimeout(t);
      }
    }
  }, [mounted, pathname, startTour]);

  // Reset step index when navigating between / and /studio unless ?tour=1 handled above
  useEffect(() => {
    if (!mounted) return;
    function handleOpenEvent() {
      if (pathname === "/" || pathname?.startsWith("/studio")) {
        startTour(0);
      } else {
        markSeen();
        router.push("/studio?tour=1");
      }
    }
    window.addEventListener(START_TOUR_EVENT, handleOpenEvent);
    return () => window.removeEventListener(START_TOUR_EVENT, handleOpenEvent);
  }, [mounted, pathname, router, markSeen, startTour]);

  // Measure target spotlight & viewport safely when tour is open
  useEffect(() => {
    if (!tourOpen || !mounted) return;

    function measure() {
      setViewportWidth(window.innerWidth);
      setViewportHeight(window.innerHeight);

      if (!currentStep?.targetSelector) {
        setTargetRect(null);
        return;
      }

      const el = document.querySelector(currentStep.targetSelector);
      if (!el) {
        setTargetRect(null);
        return;
      }

      const rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) {
        setTargetRect(null);
        return;
      }

      setTargetRect({
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      });
    }

    // Scroll target cleanly into view on step entry (top-aligned on mobile so bottom dock stays clear)
    if (currentStep?.targetSelector) {
      const targetEl = document.querySelector(currentStep.targetSelector);
      if (targetEl) {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const smallViewport = window.innerWidth <= 640;
        targetEl.scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
          block: smallViewport ? "start" : "center",
        });
      }
    }

    const rafId = window.requestAnimationFrame(measure);
    const initialTimer = window.setTimeout(measure, 160);
    const settleTimer = window.setTimeout(measure, 380);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(initialTimer);
      window.clearTimeout(settleTimer);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [tourOpen, mounted, stepIndex, currentStep]);

  // Keyboard Escape handling
  useEffect(() => {
    if (!tourOpen) return;
    dialogRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeTour();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [tourOpen, closeTour]);

  useEffect(() => {
    return () => stopSpeech();
  }, [stopSpeech]);

  // Quietly prefetch the current and next tour step so Read aloud starts immediately
  useEffect(() => {
    if (!tourOpen || !currentStep) return;
    prefetchSpeech(`${currentStep.title}. ${currentStep.body}`, locale);
    const nextStep = steps[stepIndex + 1];
    if (nextStep) {
      prefetchSpeech(`${nextStep.title}. ${nextStep.body}`, locale);
    }
  }, [tourOpen, currentStep, steps, stepIndex, locale]);

  function handleSpeak() {
    if (voiceState !== "idle") {
      stopSpeech();
      return;
    }
    void speakText({
      text: `${currentStep.title}. ${currentStep.body}`,
      language: locale,
      onLoading: () => setVoiceState("loading"),
      onPlaying: () => setVoiceState("playing"),
      onEnd: () => setVoiceState("idle"),
      onError: () => setVoiceState("idle"),
    });
  }

  function handleNext() {
    stopSpeech();
    if (currentStep.ctaNavigateToStudio) {
      setTourOpen(false);
      setTargetRect(null);
      router.push("/studio?tour=1");
      return;
    }
    if (stepIndex + 1 < steps.length) {
      setStepIndex((i) => i + 1);
    } else {
      closeTour();
    }
  }

  function handlePrev() {
    stopSpeech();
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
    }
  }

  if (!mounted) return null;

  const isMobile = viewportWidth <= 640;

  // Position desktop popover near target without overflowing viewport
  let popoverStyle: React.CSSProperties | undefined;
  if (tourOpen && !isMobile && targetRect) {
    const cardWidth = Math.min(400, viewportWidth - 32);
    const spaceBelow = viewportHeight - (targetRect.top + targetRect.height);
    const placeBelow = spaceBelow >= 240 || targetRect.top < 240;
    const topPos = placeBelow
      ? Math.min(viewportHeight - 250, Math.max(16, targetRect.top + targetRect.height + 16))
      : Math.max(16, targetRect.top - 235);
    const leftPos = Math.min(
      viewportWidth - cardWidth - 16,
      Math.max(16, targetRect.left + targetRect.width / 2 - cardWidth / 2)
    );
    popoverStyle = {
      position: "fixed",
      top: `${topPos}px`,
      left: `${leftPos}px`,
      width: `${cardWidth}px`,
      transform: "none",
    };
  }

  const progressPct = Math.round(((stepIndex + 1) / steps.length) * 100);

  return createPortal(
    <>
      {/* Gentle first-visit floating greeting prompt (never blocks header/footer after dismiss) */}
      {!tourOpen && showWelcomePrompt && (
        <div
          className={`${styles.welcomeToast} no-print`}
          role="region"
          aria-label="Teacher welcome guide"
        >
          <div className={styles.welcomeHeader}>
            <span className={styles.welcomeIcon} aria-hidden="true">
              <CompassIcon size={18} />
            </span>
            <div>
              <p className={styles.welcomeTitle}>{t.tour.welcomeTitle}</p>
              <p className={styles.welcomeBody}>{t.tour.welcomeBody}</p>
            </div>
          </div>
          <div className={styles.welcomeActions}>
            <button
              type="button"
              onClick={() => startTour(0)}
              className={styles.welcomeStartBtn}
            >
              {t.tour.showMeAround}
            </button>
            <button
              type="button"
              onClick={() => {
                markSeen();
                setShowWelcomePrompt(false);
              }}
              className={styles.welcomeDismissBtn}
            >
              {t.tour.maybeLater}
            </button>
          </div>
        </div>
      )}

      {/* Interactive Spotlight Tour Overlay */}
      {tourOpen && (
        <div className={`${styles.overlayRoot} no-print`}>
          <div
            className={`${styles.backdrop} ${targetRect ? styles.backdropTransparent : ""}`}
            onClick={closeTour}
            aria-hidden="true"
          />

          {targetRect && (
            <div
              className={styles.spotlight}
              aria-hidden="true"
              style={{
                top: `${Math.max(4, targetRect.top - 6)}px`,
                left: `${Math.max(4, targetRect.left - 6)}px`,
                width: `${Math.min(Math.max(40, viewportWidth - 8), targetRect.width + 12)}px`,
                height: `${targetRect.height + 12}px`,
              }}
            />
          )}

          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="teacher-tour-title"
            tabIndex={-1}
            className={`${styles.guideCard} ${
              isMobile
                ? styles.guideMobileDock
                : targetRect
                  ? styles.guideAnchored
                  : styles.guideCentered
            }`}
            style={popoverStyle}
          >
            <div className={styles.guideTop}>
              <span className={styles.badge}>{currentStep.badge}</span>
              <div className={styles.topControls}>
                <button
                  type="button"
                  onClick={handleSpeak}
                  className={`${styles.speakBtn} ${voiceState !== "idle" ? styles.speakActive : ""}`}
                  aria-label={voiceState !== "idle" ? t.tour.stopVoice : t.tour.readAloud}
                  title={voiceState !== "idle" ? t.tour.stopVoice : t.tour.readAloud}
                >
                  <VolumeIcon size={15} />
                  <span>
                    {voiceState === "loading"
                      ? t.tour.loadingVoice
                      : voiceState === "playing"
                        ? t.tour.stopVoice
                        : t.tour.readAloud}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={closeTour}
                  className={styles.closeBtn}
                  aria-label="Close teacher guide"
                >
                  <CloseIcon size={16} />
                </button>
              </div>
            </div>

            <div className={styles.progressTrack} aria-hidden="true">
              <div
                className={styles.progressFill}
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <h2 id="teacher-tour-title" className={styles.guideTitle}>
              {currentStep.title}
            </h2>
            <p className={styles.guideBody}>{currentStep.body}</p>

            <div className={styles.guideFooter}>
              <button
                type="button"
                onClick={closeTour}
                className={styles.skipBtn}
              >
                {t.tour.skipGuide}
              </button>

              <div className={styles.navBtns}>
                {stepIndex > 0 && (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className={styles.prevBtn}
                  >
                    <ArrowLeftIcon size={14} />
                    <span>{t.tour.backBtn}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNext}
                  className={styles.nextBtn}
                >
                  <span>
                    {currentStep.ctaNavigateToStudio
                      ? t.tour.goToStudioBtn
                      : stepIndex + 1 === steps.length
                        ? t.tour.finishBtn
                        : t.tour.nextBtn}
                  </span>
                  {!currentStep.ctaNavigateToStudio &&
                    stepIndex + 1 < steps.length && <ArrowRightIcon size={14} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>,
    document.body
  );
}
