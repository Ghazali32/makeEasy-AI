import React from "react";

export function AgentVisual({
  id,
  mark,
  channel,
  index = 0,
  large = false,
}: {
  id: string;
  mark: string;
  channel: string;
  index?: number;
  large?: boolean;
}) {
  const isLinkedIn = id === "linkedin";

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center isolate select-none ${
        large ? "h-[300px] sm:h-[360px] rounded-2xl" : "h-[220px]"
      } ${
        isLinkedIn
          ? "bg-[radial-gradient(ellipse_at_50%_65%,#2a2a2a,#121212_78%)]"
          : "bg-[radial-gradient(ellipse_at_50%_65%,#342117,#141414_78%)]"
      }`}
    >
      {/* Perspective Architectural Grid */}
      <div
        aria-hidden="true"
        className="absolute -inset-[25%] opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          transform: "perspective(520px) rotateX(38deg) rotateZ(-18deg)",
        }}
      />

      {/* Glow */}
      <div
        aria-hidden="true"
        className={`absolute w-44 h-44 rounded-full blur-3xl opacity-30 ${
          isLinkedIn ? "bg-white/25" : "bg-[#ff6320]"
        }`}
      />

      {/* 3D Isometric Emblem Tile */}
      <div
        className={`relative z-10 flex items-center justify-center rounded-2xl border transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3 ${
          large ? "w-32 h-36 text-6xl" : "w-24 h-24 text-5xl"
        } ${
          isLinkedIn
            ? "bg-gradient-to-br from-[#f2f2f2] to-[#bdbdbd] text-[#111111] border-white shadow-[8px_10px_0_#ff6320,20px_24px_40px_rgba(0,0,0,0.45)]"
            : "bg-gradient-to-br from-[#ff7a40] to-[#d94a0e] text-[#111111] border-[#ff9b6e] shadow-[8px_10px_0_#f2f2f2,20px_24px_40px_rgba(0,0,0,0.45)]"
        } font-display font-bold tracking-tight`}
        style={{
          transform: "perspective(450px) rotateY(-16deg) rotateX(8deg) rotateZ(-5deg)",
        }}
      >
        {mark}
      </div>

      {/* Telemetry Labels */}
      <span className="absolute left-5 bottom-4 font-mono text-[9px] tracking-[0.18em] uppercase text-[#a6a6a6]">
        MAKEASY / {channel.toUpperCase()} {large ? "AGENT" : "SYSTEMS"}
      </span>
      <span className="absolute right-5 top-4 font-mono text-xs text-[#ff6320]">
        0{index + 1}
      </span>
    </div>
  );
}
