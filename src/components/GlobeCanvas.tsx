import React, { useEffect, useRef } from 'react';

export const GlobeCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    // Check prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Cities lat/lng
    const cities = [
      { name: 'Jodhpur (OCSE MUN)', lat: 26.2389, lng: 73.0243, isMain: true },
      { name: 'New York (UN HQ)', lat: 40.7128, lng: -74.0060, isMain: false },
      { name: 'Geneva (UN)', lat: 46.2044, lng: 6.1432, isMain: false },
      { name: 'Vienna (UN)', lat: 48.2082, lng: 16.3738, isMain: false },
      { name: 'Nairobi (UN)', lat: -1.2921, lng: 36.8219, isMain: false },
      { name: 'Tokyo', lat: 35.6762, lng: 139.6503, isMain: false },
      { name: 'London', lat: 51.5074, lng: -0.1278, isMain: false },
      { name: 'Brasilia', lat: -15.8267, lng: -47.9218, isMain: false }
    ];

    // Constellation particles
    const particles: { x: number; y: number; r: number; alpha: number; speed: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.5,
        alpha: Math.random() * 0.5 + 0.2,
        speed: Math.random() * 0.3 + 0.1
      });
    }

    let rotationY = 0;
    let rotationX = 0.2;
    let targetRotationX = 0.2;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.3;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.3;
      targetRotationX = 0.2 + mouseY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    const resizeObserver = new ResizeObserver(handleResize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // 3D projection math
    const project = (lat: number, lng: number, radius: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng * (Math.PI / 180)) + rotationY;

      const x3d = radius * Math.sin(phi) * Math.cos(theta);
      const y3d = radius * Math.cos(phi);
      const z3d = radius * Math.sin(phi) * Math.sin(theta);

      // Rotate around X axis
      const rx3d = x3d;
      const ry3d = y3d * Math.cos(rotationX) - z3d * Math.sin(rotationX);
      const rz3d = y3d * Math.sin(rotationX) + z3d * Math.cos(rotationX);

      // Perspective scale
      const scale = 500 / (500 - rz3d);
      const cx = width / 2 + rx3d * scale;
      const cy = height / 2 + ry3d * scale;

      return { x: cx, y: cy, z: rz3d, visible: rz3d > -radius * 0.1 };
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        rotationY += 0.003;
        rotationX += (targetRotationX - rotationX) * 0.05;
      }

      const radius = Math.min(width, height) * 0.32;

      // Draw background ambient glow behind globe
      const ambientGlow = ctx.createRadialGradient(width / 2, height / 2, radius * 0.2, width / 2, height / 2, radius * 1.5);
      ambientGlow.addColorStop(0, 'rgba(22, 119, 255, 0.15)');
      ambientGlow.addColorStop(0.6, 'rgba(11, 31, 58, 0.05)');
      ambientGlow.addColorStop(1, 'rgba(7, 20, 38, 0)');
      ctx.fillStyle = ambientGlow;
      ctx.fillRect(0, 0, width, height);

      // Draw floating background stars / particles
      particles.forEach((p) => {
        if (!prefersReducedMotion) {
          p.y -= p.speed;
          if (p.y < 0) p.y = height;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(214, 179, 106, ${p.alpha})`;
        ctx.fill();
      });

      // Draw Latitude Rings
      const latSteps = [-60, -30, 0, 30, 60];
      latSteps.forEach((lat) => {
        ctx.beginPath();
        let first = true;
        for (let lng = 0; lng <= 360; lng += 10) {
          const pt = project(lat, lng, radius);
          if (pt.visible) {
            if (first) {
              ctx.moveTo(pt.x, pt.y);
              first = false;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            first = true;
          }
        }
        ctx.strokeStyle = lat === 0 ? 'rgba(77, 163, 255, 0.25)' : 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = lat === 0 ? 1.5 : 0.8;
        ctx.stroke();
      });

      // Draw Longitude Rings
      for (let lng = 0; lng < 360; lng += 30) {
        ctx.beginPath();
        let first = true;
        for (let lat = -90; lat <= 90; lat += 10) {
          const pt = project(lat, lng, radius);
          if (pt.visible) {
            if (first) {
              ctx.moveTo(pt.x, pt.y);
              first = false;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            first = true;
          }
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Project cities & draw connecting arcs from Jodhpur
      const projectedCities = cities.map((c) => ({
        ...c,
        proj: project(c.lat, c.lng, radius)
      }));

      const jodhpur = projectedCities.find((c) => c.isMain);

      if (jodhpur && jodhpur.proj.visible) {
        projectedCities.forEach((c) => {
          if (!c.isMain && c.proj.visible) {
            // Draw curved light arc from Jodhpur to city
            ctx.beginPath();
            ctx.moveTo(jodhpur.proj.x, jodhpur.proj.y);
            const midX = (jodhpur.proj.x + c.proj.x) / 2;
            const midY = (jodhpur.proj.y + c.proj.y) / 2 - 40;
            ctx.quadraticCurveTo(midX, midY, c.proj.x, c.proj.y);

            const gradient = ctx.createLinearGradient(jodhpur.proj.x, jodhpur.proj.y, c.proj.x, c.proj.y);
            gradient.addColorStop(0, 'rgba(214, 179, 106, 0.7)'); // Gold at Jodhpur
            gradient.addColorStop(1, 'rgba(77, 163, 255, 0.2)'); // Light Blue
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      }

      // Draw Cities Nodes
      projectedCities.forEach((c) => {
        if (c.proj.visible) {
          if (c.isMain) {
            // Glowing pulsing ring for Jodhpur
            const pulse = prefersReducedMotion ? 12 : 10 + Math.sin(Date.now() * 0.005) * 4;
            ctx.beginPath();
            ctx.arc(c.proj.x, c.proj.y, pulse, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(214, 179, 106, 0.25)';
            ctx.fill();

            ctx.beginPath();
            ctx.arc(c.proj.x, c.proj.y, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#D6B36A'; // Gold
            ctx.fill();

            // Label
            ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
            ctx.fillStyle = '#D6B36A';
            ctx.fillText('Jodhpur (OCSE MUN)', c.proj.x + 10, c.proj.y + 4);
          } else {
            ctx.beginPath();
            ctx.arc(c.proj.x, c.proj.y, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = '#1677FF';
            ctx.fill();
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      if (canvas.parentElement) {
        resizeObserver.unobserve(canvas.parentElement);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80 z-0"
    />
  );
};
