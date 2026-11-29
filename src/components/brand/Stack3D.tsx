"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Stack, live in 3D. He stands with his arms relaxed, breathes, swishes his tail
 * and turns his head toward the pointer. Scrolling past the hero turns him a little.
 *
 * The still render shows first and stays for anyone who prefers reduced motion,
 * has no WebGL, or is waiting on the model. three.js loads only after the page is up.
 */
export function Stack3D({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Respect data-saver: the still render is plenty.
    if (
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData
    )
      return;
    const probe = document.createElement("canvas");
    const probeGl = probe.getContext("webgl2") ?? probe.getContext("webgl");
    if (!probeGl) return;
    probeGl.getExtension("WEBGL_lose_context")?.loseContext();

    let stopped = false;
    let teardown = () => {};
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => {
      if (motion.matches) {
        teardown();
        setLive(false);
      }
    };
    motion.addEventListener("change", onMotion);

    // Wait until Stack is near the screen and the browser is idle, so the page paints first.
    let idle = 0;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        const start = () => void load();
        if ("requestIdleCallback" in window)
          idle = window.requestIdleCallback(start, { timeout: 2500 });
        else idle = globalThis.setTimeout(start, 600) as unknown as number;
      },
      { rootMargin: "200px" },
    );
    near.observe(element);

    const load = async () => {
      try {
        await build();
      } catch {
        // Keep the still render if anything about 3D fails.
      }
    };

    const build = async () => {
      const THREE = await import("three");
      const { GLTFLoader } =
        await import("three/examples/jsm/loaders/GLTFLoader.js");
      const { MeshoptDecoder } =
        await import("three/examples/jsm/libs/meshopt_decoder.module.js");
      if (stopped) return;

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
      });
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.domElement.setAttribute("aria-hidden", "true");
      renderer.domElement.className =
        "absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500";

      const scene = new THREE.Scene();
      scene.add(new THREE.HemisphereLight(0xffffff, 0x8899aa, 2.6));
      const key = new THREE.DirectionalLight(0xffffff, 2.0);
      key.position.set(1.5, 3, 4);
      scene.add(key);
      // A cool rim light lifts his navy fur off the cream background.
      const rim = new THREE.DirectionalLight(0x8ccaff, 0.5);
      rim.position.set(-2, 2, -3);
      scene.add(rim);
      const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 100);

      const gltf = await new GLTFLoader()
        .setMeshoptDecoder(MeshoptDecoder)
        .loadAsync("/brand/stack.glb");
      if (stopped) {
        renderer.dispose();
        return;
      }
      const model = gltf.scene;
      scene.add(model);
      const bones: Record<string, import("three").Bone> = {};
      model.traverse((node) => {
        if ((node as import("three").Bone).isBone)
          bones[node.name] = node as import("three").Bone;
      });
      const { head, armL, armR, tail } = bones;
      // Arms relaxed at his sides, matching the still render.
      if (armL) armL.rotation.z += -1.2;
      if (armR) armR.rotation.z += 1.2;
      const rest = {
        armL: armL?.rotation.z ?? 0,
        armR: armR?.rotation.z ?? 0,
        tail: tail?.rotation.z ?? 0,
        headX: head?.rotation.x ?? 0,
        headY: head?.rotation.y ?? 0,
      };
      const baseYaw = -0.35;
      model.rotation.y = baseYaw;
      model.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const baseY = model.position.y;

      function frame() {
        const width = element!.clientWidth;
        const height = element!.clientHeight;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        // Fit his full height with a little headroom, whatever the box shape.
        // Matches the still render, which fills the box top to bottom.
        const fitHeight = size.y * 1.2;
        const fitWidth = (size.x * 1.1) / camera.aspect;
        const span = Math.max(fitHeight, fitWidth);
        const distance =
          span / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        // Aim a little low so his feet never touch the frame edge (same as the still render).
        const aimY = center.y - size.y * 0.015;
        camera.position.set(center.x, aimY, center.z + distance);
        camera.lookAt(center.x, aimY, center.z);
        camera.updateProjectionMatrix();
      }
      frame();
      element.appendChild(renderer.domElement);

      const pointer = { x: 0, y: 0 };
      const look = { x: 0, y: 0 };
      const onPointer = (event: PointerEvent) => {
        pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });
      const resize = new ResizeObserver(frame);
      resize.observe(element);

      let visible = true;
      const seen = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(tick);
      });
      seen.observe(element);

      const clock = new THREE.Clock();
      let raf = 0;
      function tick() {
        raf = 0;
        if (!visible || stopped) return;
        const t = clock.getElapsedTime();
        look.x += (pointer.x - look.x) * 0.06;
        look.y += (pointer.y - look.y) * 0.06;
        const rect = element!.getBoundingClientRect();
        const scrolled = Math.min(
          Math.max(-rect.top / Math.max(rect.height, 1), 0),
          1,
        );

        model.rotation.y = baseYaw + look.x * 0.35 + scrolled * 0.9;
        model.position.y = baseY + Math.sin(t * 1.6) * size.y * 0.012;
        if (head) {
          head.rotation.y = rest.headY + look.x * 0.45;
          head.rotation.x = rest.headX + look.y * 0.25;
        }
        if (tail) tail.rotation.z = rest.tail + Math.sin(t * 1.3) * 0.18;
        if (armL) armL.rotation.z = rest.armL + Math.sin(t * 1.6) * 0.04;
        if (armR) armR.rotation.z = rest.armR - Math.sin(t * 1.6) * 0.04;

        renderer.render(scene, camera);
        raf = requestAnimationFrame(tick);
      }
      const lost = (event: Event) => {
        event.preventDefault();
        teardown();
        setLive(false);
      };
      renderer.domElement.addEventListener("webglcontextlost", lost);
      await renderer.compileAsync(scene, camera);
      if (stopped) {
        renderer.dispose();
        renderer.domElement.remove();
        return;
      }
      renderer.render(scene, camera);
      renderer.domElement.classList.replace("opacity-0", "opacity-100");
      setLive(true);
      raf = requestAnimationFrame(tick);

      teardown = () => {
        stopped = true;
        cancelAnimationFrame(raf);
        renderer.domElement.removeEventListener("webglcontextlost", lost);
        window.removeEventListener("pointermove", onPointer);
        resize.disconnect();
        seen.disconnect();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    return () => {
      stopped = true;
      near.disconnect();
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(idle);
      window.clearTimeout(idle);
      motion.removeEventListener("change", onMotion);
      teardown();
    };
  }, []);

  return (
    <div ref={host} className={`relative ${className}`}>
      <Image
        src="/brand/stack-poster.webp"
        alt="Stack the monkey, smiling with his arms open"
        width={800}
        height={1000}
        priority
        className={`absolute inset-0 h-full w-full object-contain transition-opacity delay-500 duration-300 ${live ? "opacity-0" : "opacity-100"}`}
      />
    </div>
  );
}
