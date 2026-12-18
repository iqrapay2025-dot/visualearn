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

const HOME_STEPS: TourStep[] = [
  {
    id: "home-welcome",
    badge: "Welcome",
    title: "Hello teacher! How are you doing today?",
    body: "You do not need any special computer or internet skills to use VisualLearn. Follow this quick guide and I will show you where to go step by step.",
  },
  {
    id: "home-preview",
    badge: "Step 1 of 3",
    title: "Look at example classroom cards",
    body: "Right here, you can click Road Safety, Plants, or Five Pillars to see how a teacher's note turns into clean picture cards.",
    targetSelector: '[data-tour="home-preview"]',
  },
  {
    id: "home-make-cards",
    badge: "Step 2 of 3",
    title: "Go to your Card Studio",
    body: "When you are ready to make your own cards, click this orange Make cards button — or tap Studio at the top of the screen.",
    targetSelector: '[data-tour="home-make-cards"]',
  },
  {
    id: "home-next",
    badge: "Step 3 of 3",
    title: "Ready to step inside the Studio?",
    body: "Tap the button below and we will open the Card Studio together so I can show you every box from top to bottom.",
    ctaNavigateToStudio: true,
  },
];

const STUDIO_STEPS: TourStep[] = [
  {
    id: "studio-welcome",
    badge: "Card Studio",
    title: "Welcome to your workspace, teacher!",
    body: "Everything here works from top to bottom. Do one box at a time, and your lesson cards will be ready for class.",
  },
  {
    id: "studio-selectors",
    badge: "Step 1",
    title: "Pick your class level and subject",
    body: "First, click Class level (like Primary 4-6) and pick your Subject so the words fit the age of your pupils.",
    targetSelector: '[data-tour="studio-selectors"]',
  },
  {
    id: "studio-note",
    badge: "Step 2",
    title: "Put in your lesson note",
    body: "Next, type or paste your lesson note into this big box. Or tap one of the Quick sample buttons just below to practice right away.",
    targetSelector: '[data-tour="studio-note"]',
  },
  {
    id: "studio-template",
    badge: "Step 3",
    title: "Pick how cards should look",
    body: "Here you can choose Flashcards, Lesson slides, or a Worksheet — or just leave the first option as it is.",
    targetSelector: '[data-tour="studio-template"]',
  },
  {
    id: "studio-actions",
    badge: "Step 4",
    title: "Tap Make cards (or Load sample)",
    body: "Click the orange Make cards button! If your note is long, it asks you to pick important points first. You can also click Load sample to practice without mobile data.",
    targetSelector: '[data-tour="studio-actions"]',
  },
  {
    id: "studio-results",
    badge: "Step 5",
    title: "Check, present, or print your cards",
    body: "Once your cards appear, read each card, tap Approve, then click Present for your class screen, Print cards for A4 paper, or Download .pptx.",
    targetSelector: '[data-tour="studio-results"]',
  },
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
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [tourOpen, setTourOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [showWelcomePrompt, setShowWelcomePrompt] = useState(false);
  const [targetRect, setTargetRect] = useState<TargetRect | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(1024);
  const [viewportHeight, setViewportHeight] = useState(800);

  const dialogRef = useRef<HTMLDivElement>(null);

  const steps = useMemo(() => {
    if (pathname?.startsWith("/studio")) return STUDIO_STEPS;
    return HOME_STEPS;
  }, [pathname]);

  const currentStep = steps[Math.min(stepIndex, steps.length - 1)] || steps[0];

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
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

  function handleSpeak() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speaking) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `${currentStep.title}. ${currentStep.body}`
    );
    utterance.rate = 0.96;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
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
  const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;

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
      {/* Gentle first-visit floating greeting prompt */}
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
              <p className={styles.welcomeTitle}>Hello teacher! How are you doing today?</p>
              <p className={styles.welcomeBody}>
                New here? Let me show you where to go, step by step.
              </p>
            </div>
          </div>
          <div className={styles.welcomeActions}>
            <button
              type="button"
              onClick={() => startTour(0)}
              className={styles.welcomeStartBtn}
            >
              Show me around
            </button>
            <button
              type="button"
              onClick={() => {
                markSeen();
                setShowWelcomePrompt(false);
              }}
              className={styles.welcomeDismissBtn}
            >
              Maybe later
            </button>
          </div>
        </div>
      )}

      {/* Subtle persistent launcher button when tour & welcome prompt are closed */}
      {!tourOpen && !showWelcomePrompt && (
        <button
          type="button"
          onClick={() => {
            if (pathname === "/" || pathname?.startsWith("/studio")) {
              startTour(0);
            } else {
              markSeen();
              router.push("/studio?tour=1");
            }
          }}
          className={`${styles.launcherBtn} no-print`}
          aria-label="Open Teacher Guide"
        >
          <CompassIcon size={16} />
          <span>Teacher guide</span>
        </button>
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
                {canSpeak && (
                  <button
                    type="button"
                    onClick={handleSpeak}
                    className={`${styles.speakBtn} ${speaking ? styles.speakActive : ""}`}
                    aria-label={speaking ? "Stop reading aloud" : "Read this step aloud"}
                    title={speaking ? "Stop voice" : "Read aloud"}
                  >
                    <VolumeIcon size={15} />
                    <span>{speaking ? "Stop voice" : "Read aloud"}</span>
                  </button>
                )}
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
                Skip guide
              </button>

              <div className={styles.navBtns}>
                {stepIndex > 0 && (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className={styles.prevBtn}
                  >
                    <ArrowLeftIcon size={14} />
                    <span>Back</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNext}
                  className={styles.nextBtn}
                >
                  <span>
                    {currentStep.ctaNavigateToStudio
                      ? "Go to Studio & continue"
                      : stepIndex + 1 === steps.length
                        ? "Finish guide"
                        : "Next step"}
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
