import { createContext, useContext, useRef, useEffect, useState, ReactNode } from "react";

type ScrollRevealContextType = {
  observedElements: Map<Element, IntersectionObserverEntry>;
  observer: IntersectionObserver | null;
};

const ScrollRevealContext = createContext<ScrollRevealContextType | null>(null);

export const ScrollRevealProvider = ({ children }: { children: ReactNode }) => {
  const [observedElements, setObservedElements] = useState<Map<Element, IntersectionObserverEntry>>(
    new Map()
  );
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        setObservedElements((prev) => {
          const newMap = new Map(prev);
          newMap.set(entry.target, entry);
          return newMap;
        });

        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        } else {
          // Optionally remove the active class when out of view
          // entry.target.classList.remove("active");
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    });

    observerRef.current = observer;

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <ScrollRevealContext.Provider
      value={{ observedElements, observer: observerRef.current }}
    >
      {children}
    </ScrollRevealContext.Provider>
  );
};

export function useScrollReveal<T extends HTMLElement>() {
  const context = useContext(ScrollRevealContext);
  const ref = useRef<T>(null);

  // Return a dummy ref if not in context to prevent errors
  if (!context) {
    console.warn("useScrollReveal must be used within ScrollRevealProvider");
    return [ref, false] as const;
  }

  useEffect(() => {
    if (ref.current && context.observer) {
      context.observer.observe(ref.current);

      return () => {
        if (ref.current && context.observer) {
          context.observer.unobserve(ref.current);
        }
      };
    }
  }, [context.observer]);

  const isVisible = ref.current ? context.observedElements.get(ref.current)?.isIntersecting : false;

  return [ref, isVisible] as const;
}
