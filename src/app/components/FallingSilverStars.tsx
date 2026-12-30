import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  phase: number;
};

type CursorParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  rotation: number;
  pink: boolean;
};

export default function FallingSilverStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrame = 0;
    let pointer = { x: -1000, y: -1000, active: false };
    const cursorParticles: CursorParticle[] = [];
    const isDesktopPointer = window.matchMedia("(pointer: fine)").matches && window.innerWidth >= 768;
    let spawnAccumulator = 0;
    let erasePoints: { x: number; y: number; until: number }[] = [];

    const stars: Star[] = Array.from({ length: Math.min(90, Math.max(45, Math.floor(width / 18))) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 2 + Math.random() * 4,
      speed: 12 + Math.random() * 28,
      drift: (Math.random() - 0.5) * 8,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const drawStar = (x: number, y: number, size: number, alpha: number) => {
      context.save();
      context.translate(x, y);
      context.globalAlpha = alpha;
      context.fillStyle = "#cfd4dc";
      context.shadowColor = "rgba(220,224,232,.95)";
      context.shadowBlur = size * 1.8;
      context.beginPath();
      context.moveTo(0, -size);
      context.quadraticCurveTo(size * 0.18, -size * 0.18, size, 0);
      context.quadraticCurveTo(size * 0.18, size * 0.18, 0, size);
      context.quadraticCurveTo(-size * 0.18, size * 0.18, -size, 0);
      context.quadraticCurveTo(-size * 0.18, -size * 0.18, 0, -size);
      context.fill();
      context.restore();
    };

    const drawCursorParticle = (particle: CursorParticle) => {
      const alpha = Math.max(0, particle.life / particle.maxLife);
      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);
      context.globalAlpha = alpha;

      context.fillStyle = "#ffb3d9";
      context.shadowColor = "rgba(255,179,217,.85)";
      context.shadowBlur = particle.size * 2.2;
      context.beginPath();
      context.moveTo(0, -particle.size);
      context.quadraticCurveTo(particle.size * 0.16, -particle.size * 0.16, particle.size, 0);
      context.quadraticCurveTo(particle.size * 0.16, particle.size * 0.16, 0, particle.size);
      context.quadraticCurveTo(-particle.size * 0.16, particle.size * 0.16, -particle.size, 0);
      context.quadraticCurveTo(-particle.size * 0.16, -particle.size * 0.16, 0, -particle.size);
      context.fill();
      context.restore();
    };

    let lastTime = performance.now();
    const animate = (time: number) => {
      const delta = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      context.clearRect(0, 0, width, height);

      if (isDesktopPointer && pointer.active) {
        spawnAccumulator += delta;
        if (spawnAccumulator > 0.012) {
          spawnAccumulator = 0;
          const angle = Math.random() * Math.PI * 2;
          const distance = 8 + Math.random() * 18;
          cursorParticles.push({
            x: pointer.x + Math.cos(angle) * distance,
            y: pointer.y + Math.sin(angle) * distance,
            vx: Math.cos(angle) * (8 + Math.random() * 18) - 4,
            vy: Math.sin(angle) * (8 + Math.random() * 18) - 12,
            size: 2 + Math.random() * 3.5,
            life: 0.55,
            maxLife: 0.55,
            rotation: Math.random() * Math.PI,
            pink: true,
          });
          if (cursorParticles.length > 110) cursorParticles.shift();
        }
      }

      for (let index = cursorParticles.length - 1; index >= 0; index -= 1) {
        const particle = cursorParticles[index];
        particle.life -= delta;
        if (particle.life <= 0) {
          cursorParticles.splice(index, 1);
          continue;
        }
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;
        particle.vx *= 0.985;
        particle.vy += 10 * delta;
        particle.rotation += delta * (particle.pink ? 2 : 4);
        drawCursorParticle(particle);
      }

      if (pointer.active) {
        erasePoints.push({ x: pointer.x, y: pointer.y, until: time + 520 });
        if (erasePoints.length > 90) erasePoints.shift();
      }
      erasePoints = erasePoints.filter((point) => point.until > time);

      for (const star of stars) {
        star.y += star.speed * delta;
        star.x += (star.drift + Math.sin(time / 900 + star.phase) * 5) * delta;
        if (star.y > height + 12) {
          star.y = -12;
          star.x = Math.random() * width;
        }
        if (star.x < -12) star.x = width + 12;
        if (star.x > width + 12) star.x = -12;

        const erased = erasePoints.some((point) => {
          const dx = star.x - point.x;
          const dy = star.y - point.y;
          return dx * dx + dy * dy < 48 * 48;
        });
        if (!erased) {
          drawStar(star.x, star.y, star.size, 0.52 + Math.sin(time / 700 + star.phase) * 0.18);
        }
      }
      animationFrame = requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY, active: true };
    };
    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45]"
    />
  );
}
