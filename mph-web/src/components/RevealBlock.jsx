import React from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function RevealBlock({ children, className = "", delayMs = 0 }) {
  const { ref, visible } = useScrollReveal(0.08);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } ${className}`}
    >
      {children}
    </div>
  );
}
