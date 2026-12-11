import { Component, Suspense, lazy, useEffect, useRef, useState, type ReactNode } from "react";

const LazySepticCutawayScene = lazy(() => import("./SepticCutawayScene"));

function hasWebGLSupport(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

interface BoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  override state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  override render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const STAGE_FALLBACK_LABELS = [
  {
    code: "01",
    title: "Residential septic tank assessment",
    note: "2-chamber underground tank & access inspection pad",
  },
  {
    code: "02",
    title: "Vacuum tanker positions on driveway",
    note: "Rear suction coupling aligned to open manhole shaft",
  },
  {
    code: "03",
    title: "Submerged sludge & wastewater extraction",
    note: "Sealed suction hose draws down both septic chambers",
  },
  {
    code: "04",
    title: "Enclosed vacuum tanker transportation",
    note: "Locked rear valve with full containment along route",
  },
  {
    code: "05",
    title: "Facility unloading & clarification",
    note: "Direct manifold transfer into authorized treatment basins",
  },
] as const;

function CutawayFallback({ activeStep }: { activeStep: number }) {
  const stage = STAGE_FALLBACK_LABELS[activeStep] ?? STAGE_FALLBACK_LABELS[0]!;
  return (
    <div className="cutaway-fallback" role="img" aria-label={stage.title}>
      <div className="cutaway-fallback__grid" aria-hidden="true" />
      <div className="cutaway-fallback__inner">
        <span className="cutaway-fallback__code">STAGE {stage.code}</span>
        <strong>{stage.title}</strong>
        <p>{stage.note}</p>
      </div>
    </div>
  );
}

export function Process3DStage({ activeStep }: { activeStep: number }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [canRender3D, setCanRender3D] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setCanRender3D(hasWebGLSupport());
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
        }
      },
      { rootMargin: "500px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fallback = <CutawayFallback activeStep={activeStep} />;

  return (
    <div ref={hostRef} className="cutaway-canvas-shell">
      {canRender3D && isVisible ? (
        <SceneErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <LazySepticCutawayScene activeStep={activeStep} />
          </Suspense>
        </SceneErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
