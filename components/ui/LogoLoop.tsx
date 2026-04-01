"use client";
import { useRef, useEffect } from "react";
import "./LogoLoop.css";

interface LogoLoopProps {
  items?: React.ReactNode[];
  speed?: number;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  logoSize?: number;
  logoGap?: number;
}

const LogoLoop: React.FC<LogoLoopProps> = ({
  items = [],
  speed = 0.5,
  direction = "left",
  pauseOnHover = true,
  logoSize = 80,
  logoGap = 60,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number>(0);
  const currX = useRef(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const dir = direction === "right" ? 1 : -1;

    const animate = () => {
      if (!pausedRef.current) {
        currX.current += dir * speed;
        const half = track.scrollWidth / 2;
        if (Math.abs(currX.current) >= half) {
          currX.current = 0;
        }
        track.style.transform = `translateX(${currX.current}px)`;
      }
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [speed, direction]);

  const handleMouseEnter = () => {
    if (pauseOnHover) pausedRef.current = true;
  };

  const handleMouseLeave = () => {
    if (pauseOnHover) pausedRef.current = false;
  };

  const allItems = [...items, ...items];

  return (
    <div className="logo-loop-wrapper">
      <div className="logo-loop-fade-left" />
      <div className="logo-loop-fade-right" />
      <div
        className="logo-loop-track"
        ref={trackRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={
          {
            "--logo-size": `${logoSize}px`,
            "--logo-gap": `${logoGap}px`,
          } as React.CSSProperties
        }
      >
        {allItems.map((item, index) => (
          <div className="logo-loop-item" key={index}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoLoop;
