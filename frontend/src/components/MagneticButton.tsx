"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  cursorType?: "button" | "order" | "explore";
  as?: "button" | "div";
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLElement>;
  disabled?: boolean;
  "aria-label"?: string;
}

export default function MagneticButton({
  children,
  className = "",
  cursorType = "button",
  as = "button",
  type = "button",
  onClick,
  disabled,
  "aria-label": ariaLabel,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    // Check if touch device
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;

      // Limit magnetic displacement to ~8px
      gsap.to(button, {
        x: distanceX * 0.25,
        y: distanceY * 0.25,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.4)",
      });
    };

    button.addEventListener("mousemove", handleMouseMove);
    button.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      button.removeEventListener("mousemove", handleMouseMove);
      button.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  if (as === "div") {
    return (
      <div
        ref={buttonRef as React.RefObject<HTMLDivElement>}
        data-cursor={cursorType}
        onClick={onClick}
        aria-label={ariaLabel}
        className={`relative inline-flex items-center justify-center transition-all duration-300 ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <button
      ref={buttonRef as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      data-cursor={cursorType}
      className={`relative inline-flex items-center justify-center transition-all duration-300 ${className}`}
    >
      {children}
    </button>
  );
}
