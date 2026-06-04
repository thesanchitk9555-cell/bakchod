import { createContext, useCallback, useContext, useEffect, useState } from "react";

interface ReducedMotionContextValue {
  reducedMotion: boolean;
  toggle: () => void;
}

const ReducedMotionContext = createContext<ReducedMotionContextValue>({
  reducedMotion: false,
  toggle: () => {},
});

export function ReducedMotionProvider({ children }: { children: React.ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const toggle = useCallback(() => {
    setReducedMotion((prev) => !prev);
  }, []);

  return (
    <ReducedMotionContext.Provider value={{ reducedMotion, toggle }}>
      {children}
    </ReducedMotionContext.Provider>
  );
}

export function useReducedMotion() {
  return useContext(ReducedMotionContext);
}
