import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export function FeaturedCarouselSkeleton() {
  return (
    <section aria-hidden className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-6 w-48 rounded-md" />
          <Skeleton className="h-4 w-64 rounded-md" />
        </div>
        <div className="hidden md:block">
          <Skeleton className="h-8 w-24 rounded-md" />
        </div>
      </div>

      {/* Horizontal carousel of product cards (skeletons) */}
      <div className="flex gap-4 overflow-auto py-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="min-w-[220px] max-w-[260px] shrink-0 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
          >
            <Skeleton className="mb-4 h-44 w-full rounded-lg" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-3/4 rounded-md" />
              <Skeleton className="h-4 w-1/2 rounded-md" />
              <div className="mt-3 flex items-center justify-between">
                <Skeleton className="h-5 w-20 rounded-md" />
                <Skeleton className="h-10 w-24 rounded-md" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}