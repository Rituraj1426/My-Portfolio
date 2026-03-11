import React, { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.3; // Slower, more subtle
        this.vy = (Math.random() - 0.5) * 0.3;
        this.radius = Math.random() * 1.5 + 0.5;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(148, 163, 184, 0.15)'; // slate-400 with low opacity
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const isMobile = window.innerWidth < 768;
      const particleCount = isMobile ? 30 : 80; // Capped for performance
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const drawLines = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.beginPath();
            // Faint connecting lines, low contrast
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.08 - distance / 1500})`; // indigo-500
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const drawGradientMesh = (t: number) => {
      const w = canvas.width;
      const h = canvas.height;
      
      // Base dark background
      ctx.fillStyle = '#020617'; // slate-950
      ctx.fillRect(0, 0, w, h);

      // Create moving radial gradients for the mesh effect
      const gradient1 = ctx.createRadialGradient(
        w * 0.2 + Math.sin(t * 0.001) * w * 0.1, 
        h * 0.3 + Math.cos(t * 0.0015) * h * 0.1, 
        0, 
        w * 0.2, h * 0.3, w * 0.6
      );
      gradient1.addColorStop(0, 'rgba(30, 27, 75, 0.4)'); // deep indigo
      gradient1.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, w, h);

      const gradient2 = ctx.createRadialGradient(
        w * 0.8 + Math.cos(t * 0.0012) * w * 0.1, 
        h * 0.7 + Math.sin(t * 0.0017) * h * 0.1, 
        0, 
        w * 0.8, h * 0.7, w * 0.6
      );
      gradient2.addColorStop(0, 'rgba(15, 23, 42, 0.6)'); // slate-900
      gradient2.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, w, h);
    };

    const animate = () => {
      time += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      drawGradientMesh(time);

      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });
      drawLines();

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    
    // Check for prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
       // Just draw static background mesh
       drawGradientMesh(0);
    } else {
       animate();
    }

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none -z-10"
      style={{ background: '#020617' }}
    />
  );
}
