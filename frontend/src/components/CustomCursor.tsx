"use client";

import { useEffect, useState, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [cursorText, setCursorText] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Check if touch device or reduced motion
    const touchQuery = window.matchMedia("(pointer: coarse)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (touchQuery.matches || reducedMotionQuery.matches) {
      setIsTouchDevice(true);
      return;
    }

    document.body.classList.add("has-custom-cursor");

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      gsap.to(dot, {
        x: mouseX,
        y: mouseY,
        duration: 0.1,
        ease: "power2.out",
      });

      gsap.to(cursor, {
        x: mouseX,
        y: mouseY,
        duration: 0.45,
        ease: "power3.out",
      });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const cursorTarget = target.closest("[data-cursor]");
      if (cursorTarget) {
        const type = cursorTarget.getAttribute("data-cursor");
        if (type === "view") {
          setCursorText("VIEW");
          setIsHovered(true);
        } else if (type === "explore") {
          setCursorText("EXPLORE");
          setIsHovered(true);
        } else if (type === "order") {
          setCursorText("ORDER");
          setIsHovered(true);
        } else if (type === "button") {
          setCursorText("");
          setIsHovered(true);
        }
      } else if (target.closest("button") || target.closest("a")) {
        setCursorText("");
        setIsHovered(true);
      } else {
        setIsHovered(false);
        setCursorText("");
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Outer Follow Cursor Ring */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-300 flex items-center justify-center ${
          isHovered
            ? "h-16 w-16 bg-caramel/20 border-caramel-light backdrop-blur-sm scale-110"
            : "h-8 w-8 border-cream/50 bg-transparent scale-100"
        }`}
      >
        {cursorText && (
          <span className="text-[10px] tracking-widest font-semibold text-cream uppercase animate-fadeIn">
            {cursorText}
          </span>
        )}
      </div>

      {/* Center Precision Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-caramel-light shadow-[0_0_8px_#D9B89C]"
      />
    </div>
  );
}
