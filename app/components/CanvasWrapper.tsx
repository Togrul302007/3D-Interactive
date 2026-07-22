"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

// Canvas-ı yalnız klient tərəfdə lazy load edirik (SSR-i keçmək və bundle size üçün)
const Scene3D = dynamic(() => import("./Scene3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] flex items-center justify-center bg-slate-900 text-white rounded-2xl">
      <p className="animate-pulse">Loading 3D Experience...</p>
    </div>
  ),
});

export default function CanvasWrapper() {
  return (
    <div className="w-full h-[500px] relative rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-950">
      <Suspense fallback={null}>
        <Scene3D />
      </Suspense>
    </div>
  );
}