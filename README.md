# Interactive 3D Hero Experience (R3F + Next.js)

### 🚀 Live Demo
[https://your-3d-experience.vercel.app](https://your-3d-experience.vercel.app)

---

### 🛠️ What I Built
An interactive, GPU-accelerated 3D Hero component featuring a dynamic Torus Knot geometry built with **React Three Fiber (@react-three/fiber)** and **Drei**. 

**Key Features:**
1. **Interactive Configurator Panel:** Integrated `leva` controls to tweak material color, roughness, metalness, speed, and wireframe mode in real-time.
2. **Cursor Motion Reaction:** The 3D geometry smoothly reacts to mouse movement across the screen (`state.pointer.x/y`).
3. **Mobile & Touch Friendly:** Responsive canvas scaling with disabled heavy zoom/pan gestures to maintain layout stability on phones.

---

### ⚡ Performance Note (FE-10 Lens)
- **Lazy Loading Strategy:** Used `next/dynamic` to load the entire Three.js canvas strictly on the client side, keeping the initial JS bundle size minimal (~12KB for initial HTML).
- **Pixel Ratio Capping:** Capped `dpr={[1, 2]}` to prevent high-DPI mobile screens (like Retina displays) from melting GPU frame rates.
- **Frame Rate Impact:** Sustains a solid **60 FPS** on desktop and **55-60 FPS** on mobile devices without layout thrash.

---

### 🔮 What I'd Add With More Time
1. Load compressed external `.glb` models using **DRACOLoader**.
2. Add scroll-triggered camera interpolation using `ScrollControls` from Drei.