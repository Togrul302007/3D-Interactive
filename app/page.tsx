import CanvasWrapper from "./components/CanvasWrapper";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 space-y-8">
      <div className="text-center max-w-2xl space-y-4">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
          Interactive 3D Web Experience
        </h1>
        <p className="text-slate-400 text-lg">
          Built with React Three Fiber, Three.js, and Leva controls. Optimized for web performance and responsive touch environments.
        </p>
      </div>

      <div className="w-full max-w-4xl">
        <CanvasWrapper />
      </div>
    </main>
  );
}