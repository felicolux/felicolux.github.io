(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- 1. Scroll progress, adaptive header surface, hero parallax & story rail ----------
  const scrollMeter = document.getElementById("scrollMeter");
  const siteHeader = document.getElementById("siteHeader");
  const hero = document.getElementById("top");
  const heroSlash = document.getElementById("heroSlash");
  const projectsSection = document.getElementById("projects");
  const storySection = document.getElementById("story");
  const chapterList = document.getElementById("chapterList");
  const chapterRailFill = document.getElementById("chapterRailFill");

  let scrollScheduled = false;
  function onScrollFrame() {
    scrollScheduled = false;
    const y = window.scrollY;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const ratio = Math.min(Math.max(y / maxScroll, 0), 1);

    if (scrollMeter) {
      scrollMeter.style.width = `${ratio * 100}%`;
    }

    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", y > 28);

      // Switch header ink to light-mode surface while scrolling over the bright Projects band
      let overLight = false;
      if (projectsSection) {
        const pRect = projectsSection.getBoundingClientRect();
        overLight = pRect.top <= 64 && pRect.bottom > 64;
      }
      siteHeader.classList.toggle("is-light", overLight);
    }

    if (heroSlash && hero && !prefersReduced) {
      const h = hero.offsetHeight || 700;
      if (y < h * 1.2) {
        const shift = (y / h) * 80;
        heroSlash.style.transform = `skewX(-16deg) translate3d(${shift}px, ${shift * 0.35}px, 0)`;
      }
    }

    if (chapterList && chapterRailFill) {
      const rect = chapterList.getBoundingClientRect();
      const pivot = window.innerHeight * 0.62;
      const fill = Math.min(Math.max((pivot - rect.top) / Math.max(rect.height, 1), 0), 1);
      chapterRailFill.style.height = `${fill * 100}%`;
    }
  }

  window.addEventListener("scroll", () => {
    if (!scrollScheduled) {
      scrollScheduled = true;
      requestAnimationFrame(onScrollFrame);
    }
  }, { passive: true });
  onScrollFrame();

  // ---------- 2. Scroll Reveal ----------
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // ---------- 3. Hero Kinetic Canvas (Zelda compass rings + Persona star shards) ----------
  const heroCanvas = document.getElementById("heroCanvas");
  if (heroCanvas) {
    const ctx = heroCanvas.getContext("2d");
    let w = 0;
    let h = 0;
    let mx = 0.5;
    let my = 0.5;
    let cx = 0.5;
    let cy = 0.5;
    let angle = 0;

    const shards = [
      { x: 0.14, y: 0.24, r: 9, speed: 0.008, color: "#f2b705" },
      { x: 0.22, y: 0.78, r: 7, speed: -0.006, color: "rgba(245,247,251,0.45)" },
      { x: 0.84, y: 0.22, r: 10, speed: 0.009, color: "#ffffff" },
      { x: 0.78, y: 0.76, r: 8, speed: -0.007, color: "#f2b705" },
      { x: 0.09, y: 0.54, r: 6, speed: 0.005, color: "#d91e36" },
      { x: 0.91, y: 0.52, r: 7, speed: -0.008, color: "rgba(255,255,255,0.55)" }
    ];

    function resizeHero() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = heroCanvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      heroCanvas.width = Math.round(w * dpr);
      heroCanvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawHero();
    }

    function drawFourPointStar(x, y, outerR, rot, fill) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      const innerR = outerR * 0.34;
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (Math.PI / 4) * i;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.restore();
    }

    function drawHero() {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      const offsetX = (cx - 0.5) * 34;
      const offsetY = (cy - 0.5) * 26;
      const centerX = w * 0.5 - offsetX;
      const centerY = h * 0.5 - offsetY;
      const baseR = Math.min(w, h) * 0.36;

      // Concentric Zelda-inspired explorer compass rings
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(angle * 0.15 + (window.scrollY * 0.0005));

      ctx.strokeStyle = "rgba(245, 247, 251, 0.09)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, baseR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([4, 10]);
      ctx.strokeStyle = "rgba(242, 183, 5, 0.24)";
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Cardinal ticks
      for (let i = 0; i < 4; i++) {
        const a = (Math.PI / 2) * i;
        ctx.strokeStyle = "rgba(245, 247, 251, 0.22)";
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (baseR - 10), Math.sin(a) * (baseR - 10));
        ctx.lineTo(Math.cos(a) * (baseR + 10), Math.sin(a) * (baseR + 10));
        ctx.stroke();
      }
      ctx.restore();

      // Persona graphic star shards
      for (const s of shards) {
        const sx = s.x * w + (cx - 0.5) * (s.r * 3.5);
        const sy = s.y * h + (cy - 0.5) * (s.r * 3.5);
        drawFourPointStar(sx, sy, s.r, angle * s.speed * 18, s.color);
      }
    }

    let heroRaf = null;
    function tickHero() {
      cx += (mx - cx) * 0.07;
      cy += (my - cy) * 0.07;
      angle += 0.012;
      drawHero();
      if (window.scrollY < (hero?.offsetHeight || 900) * 1.15 && !prefersReduced) {
        heroRaf = requestAnimationFrame(tickHero);
      } else {
        heroRaf = null;
      }
    }

    window.addEventListener("pointermove", (e) => {
      mx = e.clientX / Math.max(window.innerWidth, 1);
      my = e.clientY / Math.max(window.innerHeight, 1);
    }, { passive: true });

    window.addEventListener("scroll", () => {
      if (!heroRaf && !prefersReduced && window.scrollY < (hero?.offsetHeight || 900)) {
        heroRaf = requestAnimationFrame(tickHero);
      }
    }, { passive: true });

    window.addEventListener("resize", resizeHero);
    resizeHero();
    if (!prefersReduced) heroRaf = requestAnimationFrame(tickHero);
  }

  // ---------- 4. Interactive Lisse Cursor Physics Stage ----------
  const lisseStage = document.getElementById("lisseStage");
  const lisseCanvas = document.getElementById("lisseCanvas");
  if (lisseStage && lisseCanvas) {
    const ctx = lisseCanvas.getContext("2d");
    let w = 0;
    let h = 0;
    let material = "glass";

    let tx = 0;
    let ty = 0;
    let px = 0;
    let py = 0;
    let vx = 0;
    let vy = 0;
    let press = 1;
    let targetPress = 1;
    let isPointerInside = false;
    let ripples = [];
    let raf = null;

    function resizeLisse() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = lisseStage.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      lisseCanvas.width = Math.round(w * dpr);
      lisseCanvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!isPointerInside) {
        tx = w * 0.68;
        ty = h * 0.56;
        px = tx;
        py = ty;
      }
      drawLisse();
    }

    function traceCursorPath(ctx2) {
      ctx2.beginPath();
      ctx2.moveTo(0, 0);
      ctx2.lineTo(0, 26);
      ctx2.lineTo(6.6, 20.4);
      ctx2.lineTo(10.8, 28.4);
      ctx2.lineTo(15.2, 26.2);
      ctx2.lineTo(11.1, 18.4);
      ctx2.lineTo(19.6, 18.1);
      ctx2.closePath();
    }

    function drawLisse() {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      // Rich stage backdrop with vivid stripes so the Glass cursor visibly bends colors
      ctx.fillStyle = "#141824";
      ctx.fillRect(0, 0, w, h);

      const tileW = Math.min(w * 0.62, 340);
      const tileH = Math.min(h * 0.44, 152);
      const tileX = (w - tileW) * 0.5;
      const tileY = (h - tileH) * 0.42;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(tileX, tileY, tileW, tileH, 14);
      ctx.clip();

      const grad = ctx.createLinearGradient(tileX, tileY, tileX + tileW, tileY + tileH);
      grad.addColorStop(0, "#1d6bf3");
      grad.addColorStop(0.45, "#7e3ff2");
      grad.addColorStop(0.78, "#d91e36");
      grad.addColorStop(1, "#f2b705");
      ctx.fillStyle = grad;
      ctx.fillRect(tileX, tileY, tileW, tileH);

      // Crisp horizontal white bars to showcase optical contrast
      ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
      for (let i = 1; i <= 3; i++) {
        ctx.fillRect(tileX, tileY + (tileH / 4) * i - 3, tileW, 6);
      }

      ctx.fillStyle = "#ffffff";
      ctx.font = '700 15px "DM Sans", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Move and click to feel the spring", tileX + tileW / 2, tileY + tileH / 2);
      ctx.restore();

      // Click ripples
      for (const r of ripples) {
        const alpha = (1 - r.t) * 0.8;
        ctx.save();
        ctx.strokeStyle = material === "clay"
          ? `rgba(246, 168, 146, ${alpha})`
          : `rgba(255, 255, 255, ${alpha})`;
        ctx.lineWidth = 2 * (1 - r.t) + 0.5;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 8 + r.t * 36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Draw spring-physics cursor
      const speed = Math.hypot(vx, vy);
      const bank = Math.max(-0.34, Math.min(0.34, -vx * 0.012));
      const stretch = Math.min(0.24, speed * 0.006);
      const scale = 1.48 * press;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(bank);
      ctx.scale(scale * (1 - stretch * 0.28), scale * (1 + stretch * 0.42));

      // Contact shadow
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.38)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 4;
      traceCursorPath(ctx);

      if (material === "glass") {
        const gFill = ctx.createLinearGradient(0, 0, 20, 28);
        gFill.addColorStop(0, "rgba(255, 255, 255, 0.46)");
        gFill.addColorStop(0.5, "rgba(180, 232, 255, 0.16)");
        gFill.addColorStop(1, "rgba(255, 255, 255, 0.36)");
        ctx.fillStyle = gFill;
        ctx.fill();
        ctx.restore();

        traceCursorPath(ctx);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
        ctx.lineWidth = 1.4;
        ctx.stroke();
      } else if (material === "metal") {
        const mFill = ctx.createLinearGradient(0, 0, 20, 28);
        mFill.addColorStop(0, "#f7fafd");
        mFill.addColorStop(0.35, "#d6dde7");
        mFill.addColorStop(0.72, "#97a2b3");
        mFill.addColorStop(1, "#b4becd");
        ctx.fillStyle = mFill;
        ctx.fill();
        ctx.restore();

        traceCursorPath(ctx);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
        ctx.lineWidth = 1.1;
        ctx.stroke();
      } else {
        const cFill = ctx.createLinearGradient(0, 0, 20, 28);
        cFill.addColorStop(0, "#ffe8d9");
        cFill.addColorStop(0.55, "#f2ab94");
        cFill.addColorStop(1, "#d06a5f");
        ctx.fillStyle = cFill;
        ctx.fill();
        ctx.restore();

        traceCursorPath(ctx);
        ctx.strokeStyle = "#9b3f39";
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      ctx.restore();
    }

    function stepLisse() {
      const stiffness = 0.13;
      const damping = 0.72;
      vx = (vx + (tx - px) * stiffness) * damping;
      vy = (vy + (ty - py) * stiffness) * damping;
      px += vx;
      py += vy;

      press += (targetPress - press) * 0.28;

      for (const r of ripples) r.t += 0.048;
      ripples = ripples.filter((r) => r.t < 1);

      drawLisse();

      const moving = Math.hypot(tx - px, ty - py) > 0.2 || Math.hypot(vx, vy) > 0.2;
      const pressing = Math.abs(targetPress - press) > 0.005;
      if (moving || pressing || ripples.length > 0) {
        raf = requestAnimationFrame(stepLisse);
      } else {
        px = tx;
        py = ty;
        drawLisse();
        raf = null;
      }
    }

    function wakeLisse() {
      if (!raf) raf = requestAnimationFrame(stepLisse);
    }

    lisseStage.addEventListener("pointermove", (e) => {
      const rect = lisseStage.getBoundingClientRect();
      isPointerInside = true;
      tx = e.clientX - rect.left;
      ty = e.clientY - rect.top;
      wakeLisse();
    });

    lisseStage.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".segmented")) return;
      targetPress = 0.74;
      const rect = lisseStage.getBoundingClientRect();
      ripples.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, t: 0 });
      wakeLisse();
    });

    window.addEventListener("pointerup", () => {
      if (targetPress !== 1) {
        targetPress = 1;
        wakeLisse();
      }
    });

    lisseStage.addEventListener("pointerleave", () => {
      isPointerInside = false;
      tx = w * 0.68;
      ty = h * 0.56;
      wakeLisse();
    });

    lisseStage.querySelectorAll(".seg-option").forEach((tab) => {
      tab.addEventListener("click", (e) => {
        e.stopPropagation();
        material = tab.dataset.mat || "glass";
        lisseStage.dataset.mat = material;
        lisseStage.querySelectorAll(".seg-option").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        drawLisse();
      });
    });

    window.addEventListener("resize", resizeLisse);
    resizeLisse();
  }

  // ---------- 5. Interactive Snowball Physics Arena ----------
  const snowStage = document.getElementById("snowStage");
  const snowCanvas = document.getElementById("snowCanvas");
  if (snowStage && snowCanvas) {
    const ctx = snowCanvas.getContext("2d");
    let w = 0;
    let h = 0;
    let bx = 0;
    let by = 0;
    let bvx = 0;
    let bvy = 0;
    let tiltX = 0;
    let tiltY = 0;
    let ballR = 26;
    let trail = [];
    let snowRaf = null;

    function resizeSnow() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = snowStage.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      snowCanvas.width = Math.round(w * dpr);
      snowCanvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bx = w * 0.5;
      by = h * 0.48;
      drawSnow();
    }

    function drawSnow() {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      // Subtle target ring in center
      ctx.strokeStyle = "rgba(29, 60, 76, 0.14)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 7]);
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.48, Math.min(w, h) * 0.24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Snow trail
      for (const p of trail) {
        ctx.fillStyle = `rgba(145, 194, 218, ${p.a * 0.35})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ground shadow
      ctx.fillStyle = "rgba(29, 60, 76, 0.16)";
      ctx.beginPath();
      ctx.ellipse(bx + 3, by + ballR * 0.86, ballR * 0.9, ballR * 0.32, 0, 0, Math.PI * 2);
      ctx.fill();

      // 3D shaded snowball
      const grad = ctx.createRadialGradient(
        bx - ballR * 0.34, by - ballR * 0.34, ballR * 0.1,
        bx, by, ballR
      );
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.58, "#e6f4fa");
      grad.addColorStop(1, "#a7cde0");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(bx, by, ballR, 0, Math.PI * 2);
      ctx.fill();
    }

    function stepSnow() {
      bvx = (bvx + tiltX * 0.65) * 0.93;
      bvy = (bvy + tiltY * 0.65) * 0.93;
      bx += bvx;
      by += bvy;

      const pad = ballR + 14;
      if (bx < pad) { bx = pad; bvx *= -0.58; }
      if (bx > w - pad) { bx = w - pad; bvx *= -0.58; }
      if (by < pad) { by = pad; bvy *= -0.58; }
      if (by > h - pad - 18) { by = h - pad - 18; bvy *= -0.58; }

      const speed = Math.hypot(bvx, bvy);
      if (speed > 0.7) {
        trail.push({ x: bx, y: by, r: ballR * 0.42, a: 1 });
        if (trail.length > 22) trail.shift();
      }
      for (const p of trail) p.a *= 0.92;
      trail = trail.filter((p) => p.a > 0.04);

      drawSnow();

      if (speed > 0.08 || Math.hypot(tiltX, tiltY) > 0.02 || trail.length > 0) {
        snowRaf = requestAnimationFrame(stepSnow);
      } else {
        snowRaf = null;
      }
    }

    snowStage.addEventListener("pointermove", (e) => {
      const rect = snowStage.getBoundingClientRect();
      tiltX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      tiltY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      if (!snowRaf) snowRaf = requestAnimationFrame(stepSnow);
    });

    snowStage.addEventListener("pointerleave", () => {
      tiltX = 0;
      tiltY = 0;
    });

    window.addEventListener("resize", resizeSnow);
    resizeSnow();
  }

  // ---------- 6. Copy email action ----------
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyLabel = document.getElementById("copyEmailLabel");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "felicolux@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        if (copyLabel) copyLabel.textContent = "Copied felicolux@gmail.com";
        setTimeout(() => {
          if (copyLabel) copyLabel.textContent = `Copy ${email}`;
        }, 2200);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
})();
