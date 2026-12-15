let isSkillsActive = false;
let externalScrollY = null;

export function setSkillsCanvasActive(active) {
  isSkillsActive = active;
}

export function setCanvasSectionIndex(index) {
  externalScrollY = index * window.innerHeight;
}

export function initCanvasBg() {
  const canvas = document.getElementById('g-bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let isMobile = false;

  // Smooth interaction states
  let mouseX = 0;
  let mouseY = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;

  let scrollY = 0;
  let targetScrollY = 0;

  let animationFrameId = null;
  let isTabVisible = true;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FRAME_INTERVAL = 1000 / 30; // 30fps cap keeps ambient motion identical at half the GPU cost
  let lastFrameTime = 0;

  // Timers for occasional system events
  let lastScanlineTime = performance.now();
  let nextScanlineDelay = 22000 + Math.random() * 12000; // 22-34 sec
  let activeScanline = null; // { y: 0, opacity: 0, speed: 0 }

  let lastMarkerTime = performance.now();
  let nextMarkerDelay = 16000 + Math.random() * 10000; // 16-26 sec
  let activeMarker = null; // { x, y, label, opacity, duration, startTime }

  let nodePulseTime = 0;

  // Pre-allocated object pools (zero allocations in render loop)
  const circles = [];
  const nodes = [];
  const crosshairs = [];
  const coords = [];

  // Color constants aligned with PGR design system
  const COLOR_WHITE = '255, 255, 255';
  const COLOR_ACCENT = '209, 50, 57'; // #D13239

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    isMobile = width < 768;
    dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.scale(dpr, dpr);

    initObjects();
    if (prefersReducedMotion) render(performance.now());
  }

  function initObjects() {
    circles.length = 0;
    nodes.length = 0;
    crosshairs.length = 0;
    coords.length = 0;

    // 1. Large Technical Construction & Orbit Circles
    // Main technical hub 1 (Center-Left)
    circles.push({
      cxRatio: 0.3,
      cyRatio: 0.45,
      radius: Math.min(width, height) * (isMobile ? 0.35 : 0.28),
      rotation: 0,
      rotSpeed: 0.00015, // Extremely slow rotation
      dash: [12, 18, 4, 18],
      opacity: 0.035,
      hasDegreeTicks: true,
      hasSweepArc: true,
      arcAngle: 0,
      arcSpeed: 0.0004
    });

    // Outer concentric ring for hub 1
    circles.push({
      cxRatio: 0.3,
      cyRatio: 0.45,
      radius: Math.min(width, height) * (isMobile ? 0.48 : 0.38),
      rotation: 0,
      rotSpeed: -0.0001, // Counter rotation
      dash: [60, 40, 2, 40],
      opacity: 0.025,
      hasDegreeTicks: false,
      hasSweepArc: false
    });

    // Secondary technical hub 2 (Bottom-Right)
    if (!isMobile) {
      circles.push({
        cxRatio: 0.78,
        cyRatio: 0.7,
        radius: Math.min(width, height) * 0.24,
        rotation: Math.PI / 4,
        rotSpeed: 0.00012,
        dash: [20, 20, 20, 20],
        opacity: 0.03,
        hasDegreeTicks: true,
        hasSweepArc: false
      });
    }

    // 2. Slow Tactical Micro Nodes
    const nodeCount = isMobile ? 8 : 18;
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12, // Extremely slow drift
        vy: (Math.random() - 0.5) * 0.12,
        radius: Math.random() < 0.2 ? 2.5 : 1.5,
        baseOpacity: 0.02 + Math.random() * 0.04,
        pulseOffset: Math.random() * Math.PI * 2,
        isAccent: Math.random() < 0.15 // Occasional accent red dot
      });
    }

    // 3. Precision Engineering Crosshairs
    const crosshairCount = isMobile ? 2 : 4;
    for (let i = 0; i < crosshairCount; i++) {
      crosshairs.push({
        xRatio: 0.15 + (i * 0.25) % 0.8,
        yRatio: 0.2 + (i * 0.35) % 0.7,
        size: 10,
        opacity: 0.03 + (i % 2) * 0.02,
        parallaxFactor: 0.4 + i * 0.2
      });
    }

    // 4. Tactical Coordinate Annotations
    coords.push({
      xRatio: 0.22,
      yRatio: 0.18,
      text: 'SYS_LAT: 6.2088° S',
      val: 6.2088,
      opacity: 0.04
    });
    if (!isMobile) {
      coords.push({
        xRatio: 0.82,
        yRatio: 0.32,
        text: 'SEC_GRID_04 // 1200',
        opacity: 0.035
      });
    }
  }

  // Mouse & Scroll listeners
  window.addEventListener('mousemove', (e) => {
    targetMouseX = (e.clientX - width / 2) / (width / 2); // [-1, 1]
    targetMouseY = (e.clientY - height / 2) / (height / 2); // [-1, 1]
  }, { passive: true });

  const scrollRoot = document.getElementById('scroll-root');
  if (scrollRoot) {
    scrollRoot.addEventListener('scroll', () => {
      targetScrollY = scrollRoot.scrollTop;
    }, { passive: true });
  } else {
    window.addEventListener('scroll', () => {
      targetScrollY = window.scrollY;
    }, { passive: true });
  }

  document.addEventListener('visibilitychange', () => {
    isTabVisible = !document.hidden;
    if (isTabVisible && !animationFrameId && !prefersReducedMotion) {
      lastFrameTime = 0;
      lastScanlineTime = performance.now();
      lastMarkerTime = performance.now();
      animationFrameId = requestAnimationFrame(render);
    }
  });

  window.addEventListener('resize', resize, { passive: true });

  // Initial sizing
  resize();

  // Primary High-Performance Render Loop
  function render(time) {
    if (!isTabVisible) {
      animationFrameId = null;
      return;
    }

    if (!prefersReducedMotion && lastFrameTime && (time - lastFrameTime) < FRAME_INTERVAL) {
      animationFrameId = requestAnimationFrame(render);
      return;
    }

    const dtScale = lastFrameTime ? Math.min((time - lastFrameTime) / 16.667, 3) : 1;
    lastFrameTime = time;

    if (externalScrollY !== null) targetScrollY = externalScrollY;

    // Smooth linear interpolation for interaction states
    const lerp = Math.min(0.04 * dtScale, 0.25);
    mouseX += (targetMouseX - mouseX) * lerp;
    mouseY += (targetMouseY - mouseY) * lerp;
    scrollY += (targetScrollY - scrollY) * lerp;

    ctx.clearRect(0, 0, width, height);

    // Parallax shifts
    const px = mouseX * 8;
    const py = mouseY * 8;
    const scrollParallax = (scrollY * 0.05) % height;

    // 1. Draw Technical Circles & Blueprint Sweeps
    for (let i = 0; i < circles.length; i++) {
      const c = circles[i];
      c.rotation += c.rotSpeed * dtScale * (isSkillsActive ? 2.2 : 1.0);

      const cx = c.cxRatio * width + px * 0.5;
      const cy = c.cyRatio * height + py * 0.5 - (scrollY * 0.03);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(c.rotation);

      ctx.beginPath();
      ctx.arc(0, 0, c.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${COLOR_WHITE}, ${c.opacity * (isSkillsActive ? 1.4 : 1.0)})`;
      ctx.lineWidth = 1;
      ctx.setLineDash(c.dash);
      ctx.stroke();

      // Degree Ticks on circle rim
      if (c.hasDegreeTicks && !isMobile) {
        ctx.setLineDash([]);
        ctx.strokeStyle = `rgba(${COLOR_WHITE}, ${c.opacity * 0.8})`;
        for (let a = 0; a < Math.PI * 2; a += Math.PI / 12) {
          const x1 = Math.cos(a) * (c.radius - 4);
          const y1 = Math.sin(a) * (c.radius - 4);
          const x2 = Math.cos(a) * (c.radius + 4);
          const y2 = Math.sin(a) * (c.radius + 4);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      }

      // Radar / Scanning Sweep Arc
      if (c.hasSweepArc) {
        c.arcAngle += c.arcSpeed * dtScale * (isSkillsActive ? 1.8 : 1.0);
        const sweepGradient = ctx.createConicGradient(c.arcAngle, 0, 0);
        sweepGradient.addColorStop(0, `rgba(${COLOR_ACCENT}, ${c.opacity * (isSkillsActive ? 2.2 : 1.5)})`);
        sweepGradient.addColorStop(0.12, `rgba(${COLOR_ACCENT}, 0)`);
        sweepGradient.addColorStop(1, `rgba(${COLOR_ACCENT}, 0)`);

        ctx.beginPath();
        ctx.arc(0, 0, c.radius, 0, Math.PI * 2);
        ctx.fillStyle = sweepGradient;
        ctx.fill();
      }

      ctx.restore();
    }

    // 2. Draw Sparse Technical Nodes & Dynamic Link Lines
    nodePulseTime += (isSkillsActive ? 0.028 : 0.015) * dtScale;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx * dtScale;
      n.y += n.vy * dtScale;

      // Wrap around canvas boundaries smoothly
      if (n.x < -20) n.x = width + 20;
      if (n.x > width + 20) n.x = -20;
      if (n.y < -20) n.y = height + 20;
      if (n.y > height + 20) n.y = -20;

      const pulseOpacity = n.baseOpacity + Math.sin(nodePulseTime + n.pulseOffset) * 0.015;
      const color = n.isAccent ? COLOR_ACCENT : COLOR_WHITE;

      ctx.fillStyle = `rgba(${color}, ${Math.max(0.01, pulseOpacity)})`;
      ctx.beginPath();
      ctx.arc(n.x + px * 0.3, n.y + py * 0.3, n.radius, 0, Math.PI * 2);
      ctx.fill();

      // Draw faint connections between close nodes
      for (let j = i + 1; j < nodes.length; j++) {
        const n2 = nodes[j];
        const dx = (n.x + px * 0.3) - (n2.x + px * 0.3);
        const dy = (n.y + py * 0.3) - (n2.y + py * 0.3);
        const distSq = dx * dx + dy * dy;
        const maxDist = isMobile ? 120 : 180;

        if (distSq < maxDist * maxDist) {
          const lineAlpha = (1 - Math.sqrt(distSq) / maxDist) * 0.025;
          ctx.strokeStyle = `rgba(${COLOR_WHITE}, ${lineAlpha})`;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(n.x + px * 0.3, n.y + py * 0.3);
          ctx.lineTo(n2.x + px * 0.3, n2.y + py * 0.3);
          ctx.stroke();
        }
      }
    }

    // 3. Precision Crosshairs
    ctx.lineWidth = 1;
    ctx.setLineDash([]);
    for (let i = 0; i < crosshairs.length; i++) {
      const ch = crosshairs[i];
      const chx = ch.xRatio * width + px * ch.parallaxFactor;
      const chy = ch.yRatio * height + py * ch.parallaxFactor - (scrollParallax * 0.2);

      ctx.strokeStyle = `rgba(${COLOR_WHITE}, ${ch.opacity})`;
      ctx.beginPath();
      ctx.moveTo(chx - ch.size, chy);
      ctx.lineTo(chx + ch.size, chy);
      ctx.moveTo(chx, chy - ch.size);
      ctx.lineTo(chx, chy + ch.size);
      ctx.stroke();
    }

    // 4. Technical Coordinate Annotations
    ctx.font = '9px monospace';
    for (let i = 0; i < coords.length; i++) {
      const cd = coords[i];
      const cdx = cd.xRatio * width + px * 0.4;
      const cdy = cd.yRatio * height + py * 0.4;

      ctx.fillStyle = `rgba(${COLOR_WHITE}, ${cd.opacity})`;
      ctx.fillText(cd.text, cdx, cdy);
    }

    // ═══════════════════════════════════════════
    // OCCASIONAL SYSTEM EVENTS
    // ═══════════════════════════════════════════

    // Event A: Rare Scanline Sweep (Every 22-34 sec)
    if (!activeScanline && time - lastScanlineTime > nextScanlineDelay) {
      activeScanline = { y: 0, opacity: 0.08, speed: height * 0.0006 };
      lastScanlineTime = time;
      nextScanlineDelay = 22000 + Math.random() * 12000;
    }

    if (activeScanline) {
      activeScanline.y += activeScanline.speed * dtScale;

      const scanlineGrad = ctx.createLinearGradient(0, activeScanline.y - 12, 0, activeScanline.y);
      scanlineGrad.addColorStop(0, `rgba(${COLOR_ACCENT}, 0)`);
      scanlineGrad.addColorStop(1, `rgba(${COLOR_ACCENT}, ${activeScanline.opacity})`);

      ctx.fillStyle = scanlineGrad;
      ctx.fillRect(0, activeScanline.y - 12, width, 12);

      ctx.strokeStyle = `rgba(${COLOR_ACCENT}, ${activeScanline.opacity * 1.2})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, activeScanline.y);
      ctx.lineTo(width, activeScanline.y);
      ctx.stroke();

      if (activeScanline.y > height + 20) {
        activeScanline = null;
      }
    }

    // Event B: Rare Technical Marker Blink (Every 16-26 sec)
    if (!activeMarker && time - lastMarkerTime > nextMarkerDelay) {
      activeMarker = {
        x: 0.15 * width + Math.random() * 0.7 * width,
        y: 0.2 * height + Math.random() * 0.6 * height,
        label: `[ TRK_NODE_0${Math.floor(Math.random() * 9 + 1)} // SYNC ]`,
        startTime: time,
        duration: 1800
      };
      lastMarkerTime = time;
      nextMarkerDelay = 16000 + Math.random() * 10000;
    }

    if (activeMarker) {
      const elapsed = time - activeMarker.startTime;
      const progress = elapsed / activeMarker.duration;

      if (progress < 1) {
        let markerAlpha = 0;
        if (progress < 0.2) markerAlpha = progress / 0.2;
        else if (progress < 0.7) markerAlpha = 1;
        else markerAlpha = (1 - progress) / 0.3;

        const alpha = markerAlpha * 0.12;

        ctx.strokeStyle = `rgba(${COLOR_ACCENT}, ${alpha})`;
        ctx.strokeRect(activeMarker.x - 6, activeMarker.y - 6, 12, 12);

        ctx.fillStyle = `rgba(${COLOR_WHITE}, ${alpha * 0.9})`;
        ctx.font = '8px monospace';
        ctx.fillText(activeMarker.label, activeMarker.x + 16, activeMarker.y + 3);
      } else {
        activeMarker = null;
      }
    }

    // Request next frame (static single frame under reduced motion)
    if (!prefersReducedMotion) {
      animationFrameId = requestAnimationFrame(render);
    } else {
      animationFrameId = null;
    }
  }

  // Start loop (resize already drew static frame if prefersReducedMotion)
  if (!prefersReducedMotion) {
    animationFrameId = requestAnimationFrame(render);
  }
}
