import React, { useState, useRef, useEffect } from "react";

interface BeforeAfterSliderProps {
  beforeImg: string;
  afterImg: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function BeforeAfterSlider({
  beforeImg,
  afterImg,
  beforeLabel = "Original / Before",
  afterLabel = "Elevated Divine Finish",
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[280px] sm:h-[350px] rounded-2xl overflow-hidden shadow-xl border border-gray-100 select-none cursor-ew-resize bg-gray-200"
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
    >
      {/* After image - Background */}
      <img
        src={afterImg}
        alt="After elevation"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        referrerPolicy="no-referrer"
      />
      <div className="absolute right-4 bottom-4 bg-[#C9A227] text-white font-display text-xs font-semibold px-2.5 py-1 rounded shadow-lg backdrop-blur-sm uppercase tracking-wider">
        {afterLabel}
      </div>

      {/* Before image - Overlaid (clipped) */}
      <div
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <img
          src={beforeImg}
          alt="Before work"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ width: containerRef.current?.clientWidth }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute left-4 bottom-4 bg-[#0F2D52]/90 text-white font-display text-xs px-2.5 py-1 rounded shadow-lg backdrop-blur-sm uppercase tracking-wider">
          {beforeLabel}
        </div>
      </div>

      {/* Slider handle bar */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-[#C9A227] pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Handle slider knob */}
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-[#C9A227] flex items-center justify-center shadow-2xl">
          <div className="flex gap-0.5 justify-center items-center">
            <span className="text-[10px] text-[#C9A227] font-bold">◀</span>
            <span className="text-[10px] text-[#C9A227] font-bold">▶</span>
          </div>
        </div>
      </div>
    </div>
  );
}
