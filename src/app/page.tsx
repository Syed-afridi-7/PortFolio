"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  CHAPTERS,
  type ChapterAct,
  type LookbookProject,
} from "@/data/portfolio";
import { clamp01, getActiveChapter } from "@/lib/scrollSync";
import { Preloader } from "@/components/Preloader";
import { ScrollCanvas } from "@/components/ScrollCanvas";
import { Navbar } from "@/components/Navbar";
import { ChapterRail } from "@/components/ChapterRail";
import { MobileJumpNav } from "@/components/MobileJumpNav";
import { HeroAct } from "@/components/acts/HeroAct";
import { LookbookAct } from "@/components/acts/LookbookAct";
import { CaseStudyDrawer } from "@/components/acts/CaseStudyDrawer";
import { CadLabAct } from "@/components/acts/CadLabAct";
import { CraftStoreAct } from "@/components/acts/CraftStoreAct";
import { OrderDmModal } from "@/components/acts/OrderDmModal";
import { ContactAct } from "@/components/acts/ContactAct";

const ACT_BAND_CLASSES: Record<ChapterAct["id"], string> = {
  couture: "lg:min-h-[110vh]",
  motion: "lg:min-h-[130vh]",
  "cad-lab": "lg:min-h-[130vh]",
  craft: "lg:min-h-[95vh]",
  contact:
    "flex flex-col min-h-[108vh] [&>section]:flex-1 [&>section]:flex [&>section]:flex-col [&>section>div:nth-child(2)]:w-full [&>section>div:nth-child(2)]:flex-1 [&>section>div:nth-child(2)]:flex [&>section>div:nth-child(2)]:flex-col [&>section>div:nth-child(2)>div:nth-child(2)]:mb-20 [&>section>div:nth-child(2)>footer]:mt-auto",
};

export default function HomePage() {
  const scrollContainerRef = useRef<HTMLElement | null>(null);
  const scrollProgressRef = useRef<number>(0);
  const lenisRef = useRef<Lenis | null>(null);
  const sectionTopsRef = useRef<number[]>([]);
  const maxScrollRef = useRef<number>(1);

  const [preloadProgress, setPreloadProgress] = useState<number>(0);
  const [isInitialReady, setIsInitialReady] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeChapterId, setActiveChapterId] =
    useState<ChapterAct["id"]>("couture");
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);

  const [selectedProject, setSelectedProject] =
    useState<LookbookProject | null>(null);
  const [isDmModalOpen, setIsDmModalOpen] = useState<boolean>(false);
  const [dmInitialCollectionId, setDmInitialCollectionId] = useState<
    string | undefined
  >(undefined);
  const [dmInitialVariant, setDmInitialVariant] = useState<string | undefined>(
    undefined
  );

  const isOverlayOpen = selectedProject !== null || isDmModalOpen;
  const isOverlayOpenRef = useRef<boolean>(isOverlayOpen);
  useEffect(() => {
    isOverlayOpenRef.current = isOverlayOpen;
  }, [isOverlayOpen]);

  const handlePreloadProgress = useCallback((percent: number) => {
    setPreloadProgress(percent);
  }, []);

  const handleInitialReady = useCallback(() => {
    setIsInitialReady(true);
  }, []);

  const handleSelectProject = useCallback((project: LookbookProject) => {
    setSelectedProject(project);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handleOpenDmBuilder = useCallback(
    (initialCollectionId?: string, initialVariant?: string) => {
      setDmInitialCollectionId(initialCollectionId);
      setDmInitialVariant(initialVariant);
      setIsDmModalOpen(true);
    },
    []
  );

  const handleCloseDmModal = useCallback(() => {
    setIsDmModalOpen(false);
  }, []);

  const measureAnchors = useCallback(() => {
    const tops = CHAPTERS.map((chapter) => {
      const el = document.getElementById(`act-${chapter.id}`);
      return el ? el.getBoundingClientRect().top + window.scrollY : 0;
    });
    sectionTopsRef.current = tops;
    maxScrollRef.current = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
  }, []);

  const syncFromScroll = useCallback((rawScrollY: number) => {
    const tops = sectionTopsRef.current;
    const maxScroll = maxScrollRef.current;
    let progress = clamp01(rawScrollY / Math.max(1, maxScroll));

    if (tops.length === CHAPTERS.length) {
      const y = Math.max(0, Math.min(maxScroll, rawScrollY));
      if (y >= maxScroll - 1) {
        progress = 1;
      } else {
        for (let i = 0; i < CHAPTERS.length; i++) {
          const chapter = CHAPTERS[i];
          const segStart = tops[i];
          const segEnd =
            i < CHAPTERS.length - 1
              ? Math.max(segStart + 1, tops[i + 1])
              : Math.max(segStart + 1, maxScroll);

          if (y < segEnd || i === CHAPTERS.length - 1) {
            const localT = clamp01((y - segStart) / (segEnd - segStart));
            progress =
              chapter.scrollStart +
              localT * (chapter.scrollEnd - chapter.scrollStart);
            break;
          }
        }
      }
    }

    scrollProgressRef.current = progress;

    const quantized = Math.round(progress * 100) / 100;
    setScrollProgress((prev) => (prev === quantized ? prev : quantized));

    const chapter = getActiveChapter(progress);
    const nextIdx = CHAPTERS.findIndex((c) => c.id === chapter.id);
    setActiveChapterId((prev) => (prev === chapter.id ? prev : chapter.id));
    if (nextIdx !== -1) {
      setActiveChapterIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    }
  }, []);

  // Track prefers-reduced-motion preference
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMotionPreference = () => {
      setReducedMotion(mediaQuery.matches);
    };

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => {
      mediaQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  // Pause Lenis background scrolling whenever a drawer or modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (isOverlayOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isOverlayOpen]);

  // Lenis + GSAP ScrollTrigger choreography (or reduced-motion native scroll sync)
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    measureAnchors();
    syncFromScroll(window.scrollY);

    const prefersReduced =
      reducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const revealEls = container.querySelectorAll<HTMLElement>("[data-reveal]");
      revealEls.forEach((el) => {
        el.style.opacity = "";
        el.style.transform = "";
      });

      const handleNativeScroll = () => {
        syncFromScroll(window.scrollY);
      };

      const handleResize = () => {
        measureAnchors();
        syncFromScroll(window.scrollY);
      };

      const resizeObserver = new ResizeObserver(() => {
        measureAnchors();
        syncFromScroll(window.scrollY);
      });
      resizeObserver.observe(container);

      window.addEventListener("scroll", handleNativeScroll, { passive: true });
      window.addEventListener("resize", handleResize, { passive: true });

      return () => {
        resizeObserver.disconnect();
        window.removeEventListener("scroll", handleNativeScroll);
        window.removeEventListener("resize", handleResize);
      };
    }

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    if (isOverlayOpenRef.current) {
      lenis.stop();
    }

    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    let resizeRaf = 0;
    const handleRefresh = () => {
      measureAnchors();
      syncFromScroll(window.scrollY);
    };
    ScrollTrigger.addEventListener("refresh", handleRefresh);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const currentY = Number.isFinite(window.scrollY)
            ? window.scrollY
            : self.scroll();
          syncFromScroll(currentY);
        },
      });

      CHAPTERS.forEach((chapter) => {
        const sectionEl = document.getElementById(`act-${chapter.id}`);
        if (!sectionEl) return;

        const reveals = Array.from(
          sectionEl.querySelectorAll<HTMLElement>("[data-reveal]")
        );
        if (reveals.length === 0) return;

        if (chapter.id === "couture") {
          gsap.fromTo(
            reveals,
            { y: 14, opacity: 0.01 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: "power3.out",
              overwrite: "auto",
              clearProps: "transform,opacity",
            }
          );
          return;
        }

        gsap.fromTo(
          reveals,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.07,
            ease: "power3.out",
            overwrite: "auto",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, scrollContainerRef);

    const resizeObserver = new ResizeObserver(() => {
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(() => {
        measureAnchors();
        ScrollTrigger.refresh();
      });
    });
    resizeObserver.observe(container);

    ScrollTrigger.refresh();

    return () => {
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeObserver.disconnect();
      ScrollTrigger.removeEventListener("refresh", handleRefresh);
      ctx.revert();
      gsap.ticker.remove(updateLenis);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion, measureAnchors, syncFromScroll]);

  const handleNavigate = useCallback(
    (chapterId: ChapterAct["id"]) => {
      const target = document.getElementById(`act-${chapterId}`);
      if (!target) return;

      if (reducedMotion || !lenisRef.current) {
        target.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "start",
        });
        return;
      }

      lenisRef.current.scrollTo(target, {
        offset: 0,
        duration: 1.1,
        onComplete: () => {
          ScrollTrigger.refresh();
        },
      });
    },
    [reducedMotion]
  );

  const handleExploreTech = useCallback(() => {
    handleNavigate("motion");
  }, [handleNavigate]);

  const handleVisitCraft = useCallback(() => {
    handleNavigate("craft");
  }, [handleNavigate]);

  return (
    <div className="relative min-h-screen bg-obsidian text-ivory">
      <Preloader progress={preloadProgress} isReady={isInitialReady} />

      <ScrollCanvas
        scrollProgressRef={scrollProgressRef}
        activeChapterIndex={activeChapterIndex}
        reducedMotion={reducedMotion}
        onPreloadProgress={handlePreloadProgress}
        onInitialReady={handleInitialReady}
      />

      {/* Left-to-right editorial gradient scrim for legibility over full-bleed 3D frames */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[1] pointer-events-none scrim-ltr"
      />

      <Navbar
        activeChapterId={activeChapterId}
        scrollProgress={scrollProgress}
        onNavigate={handleNavigate}
      />

      <ChapterRail
        activeChapterId={activeChapterId}
        scrollProgress={scrollProgress}
        onNavigate={handleNavigate}
      />

      <MobileJumpNav
        activeChapterId={activeChapterId}
        onNavigate={handleNavigate}
      />

      <main ref={scrollContainerRef} className="relative z-10">
        <div
          id="act-couture"
          data-chapter="couture"
          className={ACT_BAND_CLASSES.couture}
        >
          <HeroAct
            onExploreTech={handleExploreTech}
            onVisitCraft={handleVisitCraft}
          />
        </div>

        <div
          id="act-motion"
          data-chapter="motion"
          className={ACT_BAND_CLASSES.motion}
        >
          <LookbookAct onSelectProject={handleSelectProject} />
        </div>

        <div
          id="act-cad-lab"
          data-chapter="cad-lab"
          className={ACT_BAND_CLASSES["cad-lab"]}
        >
          <CadLabAct />
        </div>

        <div
          id="act-craft"
          data-chapter="craft"
          className={ACT_BAND_CLASSES.craft}
        >
          <CraftStoreAct onOpenDmBuilder={handleOpenDmBuilder} />
        </div>

        <div
          id="act-contact"
          data-chapter="contact"
          className={ACT_BAND_CLASSES.contact}
        >
          <ContactAct />
        </div>
      </main>

      <CaseStudyDrawer
        project={selectedProject}
        onClose={handleCloseDrawer}
      />

      <OrderDmModal
        isOpen={isDmModalOpen}
        initialCollectionId={dmInitialCollectionId}
        initialVariant={dmInitialVariant}
        onClose={handleCloseDmModal}
      />
    </div>
  );
}
