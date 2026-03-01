"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Grid2x2 } from "lucide-react";
import type { ALL_CATEGORIES_QUERYResult } from "@/sanity.types";
import { cn } from "@/lib/utils";

interface CategoryTilesProps {
  categories: ALL_CATEGORIES_QUERYResult;
  activeCategory?: string;
}

export function CategoryTiles({
  categories,
  activeCategory,
}: CategoryTilesProps) {
  const [isHoveringLeft, setIsHoveringLeft] = useState(false);
  const [isHoveringRight, setIsHoveringRight] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);

  const startAutoScroll = (direction: "left" | "right") => {
    const scrollStep = () => {
      if (scrollRef.current) {
        // Reduced frequency and amount for a much smoother, slower "premium" feel
        const amount = direction === "left" ? -6 : 6;
        scrollRef.current.scrollLeft += amount;
        animationRef.current = requestAnimationFrame(scrollStep);
      }
    };
    animationRef.current = requestAnimationFrame(scrollStep);
  };

  const stopAutoScroll = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  };

  useEffect(() => {
    if (isHoveringLeft) startAutoScroll("left");
    else if (isHoveringRight) startAutoScroll("right");
    else stopAutoScroll();
    return () => stopAutoScroll();
  }, [isHoveringLeft, isHoveringRight]);

  return (
    <div className="group relative w-full border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      {/* Invisible Hover Zones for Auto-Scroll - Positioned at edges with visual feedback */}
      <div
        className="absolute left-0 top-0 z-30 h-full w-20 cursor-w-resize transition-opacity duration-500 hover:bg-zinc-900/[0.02] dark:hover:bg-white/[0.02]"
        onMouseEnter={() => setIsHoveringLeft(true)}
        onMouseLeave={() => setIsHoveringLeft(false)}
      />
      <div
        className="absolute right-0 top-0 z-30 h-full w-20 cursor-e-resize transition-opacity duration-500 hover:bg-zinc-900/[0.02] dark:hover:bg-white/[0.02]"
        onMouseEnter={() => setIsHoveringRight(true)}
        onMouseLeave={() => setIsHoveringRight(false)}
      />

      {/* Horizontal scrolling container */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-8 pt-4 px-6 sm:px-12 lg:px-16 scrollbar-hide"
        style={{
          scrollBehavior: "auto", // Crucial for JS-driven animation
        }}
      >
        {/* All Products tile */}
        <Link
          href="/"
          className={cn(
            "group/tile relative flex-shrink-0 overflow-hidden rounded-xl transition-all duration-400",
            !activeCategory
              ? "ring-2 ring-amber-500 ring-offset-2 dark:ring-offset-zinc-900"
              : "hover:ring-2 hover:ring-zinc-300 hover:ring-offset-2 dark:hover:ring-zinc-600 dark:hover:ring-offset-zinc-900"
          )}
        >
          <div className="relative h-32 w-56 sm:h-56 sm:w-80">
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 dark:from-zinc-700 dark:to-zinc-800" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Grid2x2 className="h-12 w-12 text-white/30 transition-transform duration-500 group-hover/tile:scale-110 group-hover/tile:text-white/50" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <span className="text-base font-semibold tracking-tight text-white sm:text-lg">
                All Products
              </span>
            </div>
          </div>
        </Link>

        {/* Category tiles */}
        {categories.map((category) => {
          const isActive = activeCategory === category.slug;
          const imageUrl = category.image?.asset?.url;

          return (
            <Link
              key={category._id}
              href={`/?category=${category.slug}`}
              className={cn(
                "group/tile relative flex-shrink-0 overflow-hidden rounded-xl transition-all duration-400",
                isActive
                  ? "ring-2 ring-amber-500 ring-offset-2 dark:ring-offset-zinc-900"
                  : "hover:ring-2 hover:ring-zinc-300 hover:ring-offset-2 dark:hover:ring-zinc-600 dark:hover:ring-offset-zinc-900"
              )}
            >
              <div className="relative h-32 w-56 sm:h-56 sm:w-80">
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={category.title ?? "Category"}
                    fill
                    draggable={false}
                    className="pointer-events-none object-cover transition-transform duration-700 group-hover/tile:scale-110"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500 to-orange-600" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover/tile:from-black/90" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="text-base font-semibold tracking-tight text-white sm:text-lg">
                    {category.title}
                  </span>
                </div>
                {isActive && (
                  <div className="absolute right-3 top-3">
                    <span className="flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-500" />
                    </span>
                  </div>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
