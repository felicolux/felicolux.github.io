(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  // Inject SVG metallic gradient for Lisse mini-stage cursor
  const stageSvg = document.querySelector("#stageCursor svg");
  if (stageSvg) {
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    defs.innerHTML = `
      <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f7fafd"/>
        <stop offset="45%" stop-color="#c3cbd6"/>
        <stop offset="100%" stop-color="#7c8798"/>
      </linearGradient>`;
    stageSvg.prepend(defs);
  }

  // ---------- Toast helper ----------
  const toast = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1900);
  }

  // ---------- Confetti burst ----------
  function spawnConfetti(x, y, count = 18) {
    if (prefersReduced) return;
    const colors = ["#2f7df6", "#65c7f7", "#ff9f7f", "#38c996", "#ffd86b", "#17161a"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "confetti";
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.background = colors[i % colors.length];
      document.body.appendChild(el);

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 60 + Math.random() * 90;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 40;
      const rot = (Math.random() - 0.5) * 420;

      el.animate(
        [
          { transform: "translate(0, 0) rotate(0deg) scale(1)", opacity: 1 },
          { transform: `translate(${dx}px, ${dy + 80}px) rotate(${rot}deg) scale(0.3)`, opacity: 0 }
        ],
        { duration: 750 + Math.random() * 250, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      ).onfinish = () => el.remove();
    }
  }

  // ---------- Scroll progress, parallax, topbar & timeline fill ----------
  const scrollProgress = document.getElementById("scrollProgress");
  const topbar = document.getElementById("topbar");
  const bgGrid = document.getElementById("bgGrid");
  const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));
  const timeline = document.querySelector(".timeline");
  const timelineFill = document.getElementById("timelineFill");

  let scrollTicking = false;
  function updateOnScroll() {
    scrollTicking = false;
    const y = window.scrollY;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const pct = Math.min(Math.max(y / maxScroll, 0), 1);

    if (scrollProgress) scrollProgress.style.width = `${pct * 100}%`;
    if (topbar) topbar.classList.toggle("scrolled", y > 24);

    if (!prefersReduced) {
      if (bgGrid) bgGrid.style.transform = `translate3d(0, ${y * 0.08}px, 0)`;
      for (const el of parallaxEls) {
        const speed = parseFloat(el.dataset.parallax || "0");
        el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
      }
    }

    if (timeline && timelineFill) {
      const rect = timeline.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.68;
      const progress = Math.min(Math.max((viewMid - rect.top) / rect.height, 0), 1);
      timelineFill.style.height = `${progress * 100}%`;
    }
  }

  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });
  updateOnScroll();

  // ---------- Scroll-Reveal Intersection Observer ----------
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // ---------- Elastic Glass Cursor Follower (desktop only) ----------
  const cursorToy = document.getElementById("cursorToy");
  const cursorLabel = document.getElementById("cursorLabel");
  const cursorToggle = document.getElementById("cursorToggle");
  const cursorToggleText = document.getElementById("cursorToggleText");
  const cursorToggleDot = cursorToggle?.querySelector(".cursor-toggle-dot");

  let cursorEnabled = !isTouch && !prefersReduced;
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cx = mouseX;
  let cy = mouseY;
  let cursorRaf = null;

  function animateCursor() {
    cx += (mouseX - cx) * 0.18;
    cy += (mouseY - cy) * 0.18;
    const vx = mouseX - cx;
    const vy = mouseY - cy;
    const tilt = Math.max(-14, Math.min(14, vx * 0.25));
    if (cursorToy) {
      cursorToy.style.transform = `translate3d(${cx}px, ${cy}px, 0) rotate(${tilt}deg)`;
    }
    if (Math.hypot(vx, vy) > 0.25) {
      cursorRaf = requestAnimationFrame(animateCursor);
    } else {
      cursorRaf = null;
    }
  }

  if (!isTouch && !prefersReduced && cursorToy) {
    window.addEventListener("pointermove", (e) => {
      if (!cursorEnabled) return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorToy.classList.add("visible");
      if (!cursorRaf) cursorRaf = requestAnimationFrame(animateCursor);
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      cursorToy.classList.remove("visible");
    });

    document.querySelectorAll("[data-cursor]").forEach((el) => {
      el.addEventListener("pointerenter", () => {
        if (!cursorEnabled) return;
        cursorLabel.textContent = el.dataset.cursor || "";
        cursorToy.classList.add("labeled");
      });
      el.addEventListener("pointerleave", () => {
        cursorToy.classList.remove("labeled");
      });
    });
  }

  if (cursorToggle) {
    cursorToggle.addEventListener("click", () => {
      cursorEnabled = !cursorEnabled;
      cursorToy?.classList.toggle("off", !cursorEnabled);
      cursorToggleDot?.classList.toggle("off", !cursorEnabled);
      if (cursorToggleText) {
        cursorToggleText.textContent = `Glass cursor: ${cursorEnabled ? "ON" : "OFF"}`;
      }
      showToast(cursorEnabled ? "Glass cursor enabled ✨" : "Glass cursor paused");
    });
  }

  // ---------- Magnetic buttons ----------
  if (!isTouch && !prefersReduced) {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.24;
        btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  // ---------- 3D Tilt Project Cards ----------
  if (!isTouch && !prefersReduced) {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${-py * 4.5}deg) rotateY(${px * 5.5}deg) translateY(-3px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  // ---------- Interactive Stickers ----------
  document.querySelectorAll(".sticker").forEach((sticker) => {
    sticker.addEventListener("click", (e) => {
      const r = sticker.getBoundingClientRect();
      spawnConfetti(r.left + r.width / 2, r.top + r.height / 2, 14);
      sticker.classList.add("pop");
      setTimeout(() => sticker.classList.remove("pop"), 320);
      showToast(sticker.dataset.pop || "Nice!");
    });
  });

  // ---------- Lisse Mini Interactive Stage ----------
  const lisseStage = document.getElementById("lisseStage");
  const stageCursor = document.getElementById("stageCursor");
  if (lisseStage && stageCursor) {
    let sx = 0, sy = 0, tx = 0, ty = 0, sRaf = null;
    function tickStage() {
      sx += (tx - sx) * 0.14;
      sy += (ty - sy) * 0.14;
      const bank = Math.max(-18, Math.min(18, (tx - sx) * 0.35));
      stageCursor.style.transform = `translate3d(${sx}px, ${sy}px, 0) rotate(${bank}deg)`;
      if (Math.hypot(tx - sx, ty - sy) > 0.25) {
        sRaf = requestAnimationFrame(tickStage);
      } else {
        sRaf = null;
      }
    }

    lisseStage.addEventListener("pointermove", (e) => {
      const r = lisseStage.getBoundingClientRect();
      tx = e.clientX - (r.left + r.width / 2);
      ty = e.clientY - (r.top + r.height / 2);
      if (!sRaf) sRaf = requestAnimationFrame(tickStage);
    });

    lisseStage.addEventListener("pointerleave", () => {
      tx = 0;
      ty = 0;
      if (!sRaf) sRaf = requestAnimationFrame(tickStage);
    });

    lisseStage.querySelectorAll(".mat-pill").forEach((pill) => {
      pill.addEventListener("click", (e) => {
        e.stopPropagation();
        lisseStage.dataset.mat = pill.dataset.mat;
        lisseStage.querySelectorAll(".mat-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
      });
    });
  }

  // ---------- Snowball Mini Tilt Arena ----------
  const snowStage = document.getElementById("snowStage");
  const snowBall = document.getElementById("snowBall");
  if (snowStage && snowBall) {
    let bx = 0, by = 0, btx = 0, bty = 0, bRaf = null;
    function tickBall() {
      bx += (btx - bx) * 0.1;
      by += (bty - by) * 0.1;
      const rot = (bx + by) * 1.4;
      snowBall.style.transform = `translate3d(${bx}px, ${by}px, 0) rotate(${rot}deg)`;
      if (Math.hypot(btx - bx, bty - by) > 0.2) {
        bRaf = requestAnimationFrame(tickBall);
      } else {
        bRaf = null;
      }
    }

    snowStage.addEventListener("pointermove", (e) => {
      const r = snowStage.getBoundingClientRect();
      btx = Math.max(-78, Math.min(78, (e.clientX - (r.left + r.width / 2)) * 0.6));
      bty = Math.max(-52, Math.min(52, (e.clientY - (r.top + r.height / 2)) * 0.6));
      if (!bRaf) bRaf = requestAnimationFrame(tickBall);
    });

    snowStage.addEventListener("pointerleave", () => {
      btx = 0;
      bty = 0;
      if (!bRaf) bRaf = requestAnimationFrame(tickBall);
    });
  }

  // ---------- Copy email with confetti ----------
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyLabel = document.getElementById("copyEmailLabel");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "felicolux@gmail.com";
      const r = copyBtn.getBoundingClientRect();
      try {
        await navigator.clipboard.writeText(email);
        if (copyLabel) copyLabel.textContent = "Copied! ✓";
        spawnConfetti(r.left + r.width / 2, r.top + r.height / 2, 22);
        showToast("Email copied to clipboard");
        setTimeout(() => {
          if (copyLabel) copyLabel.textContent = `Copy ${email}`;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
})();
