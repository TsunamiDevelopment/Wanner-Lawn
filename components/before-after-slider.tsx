"use client"

import type React from "react"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"

interface BeforeAfterSliderProps {
  beforeSrc: string
  afterSrc: string
  beforeAlt: string
  afterAlt: string
  title: string
  description: string
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  title,
  description,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(50)
  const isDraggingRef = useRef(false)

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const x = clientX - rect.left
    const pct = Math.min(100, Math.max(0, (x / rect.width) * 100))
    setPosition(pct)
  }, [])

  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!isDraggingRef.current) return
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX
      updatePosition(clientX)
    }
    const stopDragging = () => {
      isDraggingRef.current = false
    }

    window.addEventListener("mousemove", handleMove)
    window.addEventListener("mouseup", stopDragging)
    window.addEventListener("touchmove", handleMove)
    window.addEventListener("touchend", stopDragging)
    return () => {
      window.removeEventListener("mousemove", handleMove)
      window.removeEventListener("mouseup", stopDragging)
      window.removeEventListener("touchmove", handleMove)
      window.removeEventListener("touchend", stopDragging)
    }
  }, [updatePosition])

  const startDragging = (clientX: number) => {
    isDraggingRef.current = true
    updatePosition(clientX)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      setPosition((p) => Math.max(0, p - 5))
    } else if (e.key === "ArrowRight") {
      setPosition((p) => Math.min(100, p + 5))
    }
  }

  return (
    <div className="relative group">
      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-2xl shadow-2xl bg-gray-200 h-80 select-none touch-none cursor-ew-resize"
        onMouseDown={(e) => startDragging(e.clientX)}
        onTouchStart={(e) => startDragging(e.touches[0].clientX)}
      >
        {/* After Image (full, underneath) */}
        <Image
          src={afterSrc || "/placeholder.svg"}
          alt={afterAlt}
          fill
          className="object-cover pointer-events-none"
          draggable={false}
        />
        <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
          AFTER
        </div>

        {/* Before Image (clipped on top) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc || "/placeholder.svg"}
            alt={beforeAlt}
            fill
            className="object-cover"
            draggable={false}
          />
          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            BEFORE
          </div>
        </div>

        {/* Slider handle */}
        <div
          className="absolute inset-y-0 w-1 bg-white shadow-lg z-20"
          style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        >
          <button
            type="button"
            aria-label="Drag to compare before and after"
            onKeyDown={handleKeyDown}
            onMouseDown={(e) => {
              e.stopPropagation()
              startDragging(e.clientX)
            }}
            onTouchStart={(e) => {
              e.stopPropagation()
              startDragging(e.touches[0].clientX)
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center cursor-grab active:cursor-grabbing focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <svg className="w-5 h-5 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M8 7l-4 5 4 5M16 7l4 5-4 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      <div className="mt-6 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  )
}
