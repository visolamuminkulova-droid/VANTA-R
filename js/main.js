/* VANTA R marketing site — ultra pro */
(function () {
  "use strict";

  const STORAGE_KEY = "vantaR_build";
  const CDN_SIDE = [
    "https://images.higgs.ai/?default=1&output=webp&url=" + encodeURIComponent("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062437_2a8444f8-f6f6-4207-8a98-89a8abfe8f20.png") + "&w=1400&q=85",
    "https://images.higgs.ai/?default=1&output=webp&url=" + encodeURIComponent("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062536_f2ef62ae-678c-4bbe-8709-72a2b92d65c3.png") + "&w=1400&q=85",
    "https://images.higgs.ai/?default=1&output=webp&url=" + encodeURIComponent("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062537_5960ed82-0103-42e9-b21f-70447b19c036.png") + "&w=1400&q=85",
    "https://images.higgs.ai/?default=1&output=webp&url=" + encodeURIComponent("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062538_dc38f3f7-adb0-4614-844f-1db89777eb04.png") + "&w=1400&q=85"
  ];

  function showMyBuild(){
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if(!raw) return;
      const b = JSON.parse(raw);
      const sec = document.getElementById("mybuild");
      if(!sec) return;
      sec.style.display = "";
      const nav = document.getElementById("navMyBuild");
      if(nav) nav.style.display = "";
      const img = document.getElementById("myBuildImg");
      if(img){
        const idx = typeof b.paint === "number" ? b.paint : 0;
        img.src = CDN_SIDE[idx] || CDN_SIDE[0];
        img.alt = "VANTA R " + (b.paintName || "");
      }
      const set = (id, val) => { const el = document.getElementById(id); if(el) el.textContent = val || "—"; };
      set("mbColour", b.paintName);
      set("mbWheel", b.wheelName);
      set("mbMat", b.matName);
      set("mbMotor", (b.motorName || "") + (b.motorPower ? " · " + b.motorPower : ""));
      set("mbGlass", b.glassName);
      set("mbPrice", b.price ? "$ " + Number(b.price).toLocaleString() : "—");
      const hero = document.querySelector(".hero-img");
      if(hero && typeof b.paint === "number") hero.src = CDN_SIDE[b.paint] || hero.src;
    } catch(e){}
  }

  window.addEventListener("load", () => {
    showMyBuild();
    const hero = document.querySelector(".hero");
    if(hero) setTimeout(() => hero.classList.add("ready"), 80);
    setTimeout(() => {
      const loader = document.getElementById("loader");
      if (loader) loader.classList.add("done");
    }, 450);
  });

  // Header scroll
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => io.observe(el));
  }

  // Count-up stats
  const stats = document.querySelectorAll(".stat-value[data-count]");
  if (stats.length) {
    const animate = (el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const duration = 1400;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = target * eased;
        el.textContent = decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString();
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          animate(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    stats.forEach((s) => io.observe(s));
  }

  // Mobile menu
  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.style.display === "flex";
      nav.style.display = open ? "none" : "flex";
      if (!open) {
        Object.assign(nav.style, {
          position: "fixed", top: "72px", left: 0, right: 0,
          flexDirection: "column", gap: "20px", padding: "28px",
          background: "rgba(5,4,3,.98)", borderBottom: "1px solid #2a2424", zIndex: "99",
        });
      }
    });
  }
})();
