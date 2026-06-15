"use client";

import { useEffect, useState, useRef } from "react";

interface CounterProps {
  value: string;
  duration?: number;
}

export default function Counter({ value, duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  // Extract clean number (removing commas) and suffix (like '+' or '%')
  const cleanNumberStr = value.replace(/,/g, "").replace(/[^0-9]/g, "");
  const numericValue = parseInt(cleanNumberStr, 10) || 0;
  const suffix = value.replace(/[0-9,]/g, "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime: number | null = null;
          
          const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);
            
            // Ease out quadratic formula
            const easeProgress = percentage * (2 - percentage);
            
            setCount(Math.floor(easeProgress * numericValue));
            
            if (progress < duration) {
              requestAnimationFrame(animate);
            } else {
              setCount(numericValue);
            }
          };
          
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    const currentEl = elementRef.current;
    if (currentEl) {
      observer.observe(currentEl);
    }

    return () => {
      if (currentEl) {
        observer.unobserve(currentEl);
      }
      observer.disconnect();
    };
  }, [numericValue, duration]);

  return (
    <span ref={elementRef}>
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}
