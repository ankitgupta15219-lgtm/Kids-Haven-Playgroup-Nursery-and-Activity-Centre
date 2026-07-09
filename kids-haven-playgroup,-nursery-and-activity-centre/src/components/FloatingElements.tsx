import React from "react";

export function FloatingCloud({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute select-none pointer-events-none animate-drift opacity-60 ${className}`}>
      <svg width="120" height="60" viewBox="0 0 120 60" fill="currentColor" className="text-white drop-shadow-sm">
        <path d="M20 50 C10 50, 5 42, 10 32 C5 22, 15 12, 28 16 C35 5, 55 5, 62 15 C72 8, 88 12, 90 24 C100 20, 112 28, 108 40 C114 50, 100 56, 90 52 C80 58, 40 58, 20 50 Z" />
      </svg>
    </div>
  );
}

export function FloatingBalloon({ className = "", color = "coral" }: { className?: string; color?: string }) {
  const colorMap: Record<string, string> = {
    coral: "text-brand-coral",
    yellow: "text-brand-yellow",
    sky: "text-brand-sky",
    mint: "text-brand-mint",
    lavender: "text-brand-lavender",
    pink: "text-brand-pink",
  };

  const selectedColor = colorMap[color] || "text-brand-coral";

  return (
    <div className={`absolute select-none pointer-events-none animate-float ${className}`}>
      <svg width="60" height="90" viewBox="0 0 60 90" fill="currentColor" className={`${selectedColor} drop-shadow-md`}>
        {/* Balloon Body */}
        <path d="M30 10 C12 10, 5 25, 5 42 C5 58, 15 65, 30 65 C45 65, 55 58, 55 42 C55 25, 48 10, 30 10 Z" />
        {/* Balloon Knot */}
        <polygon points="30,65 26,71 34,71" />
        {/* Balloon String */}
        <path d="M30 71 Q28 80, 32 90" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function FloatingStar({ className = "", color = "yellow" }: { className?: string; color?: string }) {
  const colorMap: Record<string, string> = {
    yellow: "text-brand-yellow",
    pink: "text-brand-pink",
    sky: "text-brand-sky",
    lavender: "text-brand-lavender",
  };

  const selectedColor = colorMap[color] || "text-brand-yellow";

  return (
    <div className={`absolute select-none pointer-events-none animate-spin-slow ${className}`}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={`${selectedColor}`}>
        <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.4 8.168L12 18.896l-7.334 3.857 1.4-8.168L.132 9.21l8.2-1.192z" />
      </svg>
    </div>
  );
}

export function FloatingPaperPlane({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute select-none pointer-events-none animate-float-reverse ${className}`}>
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-sky">
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    </div>
  );
}

export function BackgroundBlobs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 select-none">
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-rose-100/50 blur-3xl" />
      <div className="absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-amber-100/40 blur-3xl animate-float-slow" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 rounded-full bg-sky-100/50 blur-3xl animate-float-reverse" />
      <div className="absolute -bottom-40 right-20 w-96 h-96 rounded-full bg-purple-100/50 blur-3xl" />
    </div>
  );
}
