// Sahadat Hussain — Portfolio interactions
(function () {
  "use strict";

  /* Sticky nav shadow */
  var nav = document.querySelector(".nav");
  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");
  menuBtn.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  navLinks.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  /* Mouse spotlight glow (desktop only) */
  var spot = document.querySelector(".spotlight");
  if (window.matchMedia("(pointer: fine)").matches) {
    var tx = innerWidth / 2, ty = innerHeight / 3, cx = tx, cy = ty;
    window.addEventListener("pointermove", function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      spot.style.left = cx + "px"; spot.style.top = cy + "px";
      requestAnimationFrame(loop);
    })();
  } else {
    spot.style.display = "none";
  }

  /* Project card tilt (desktop only) */
  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".project-media").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          "rotateY(" + (x * 9) + "deg) rotateX(" + (-y * 9) + "deg) translateY(-5px)";
      });
      card.addEventListener("pointerleave", function () { card.style.transform = ""; });
    });
  }

  /* Safety: content must never stay invisible if animation/CDN fails.
     Force hero + nav visible shortly after load no matter what. */
  function forceVisible(selector) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.style.opacity = "1";
      el.style.visibility = "visible";
      el.style.transform = "";
    });
  }
  setTimeout(function () {
    forceVisible(".nav, .hero .reveal, .hero-photo, .orbit-icon-inner");
  }, 2200);
  window.addEventListener("load", function () {
    setTimeout(function () {
      forceVisible(".nav, .hero .reveal, .hero-photo, .orbit-icon-inner");
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    }, 2400);
  });

  /* GSAP animations (enhancement only — page is visible without them) */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".nav", { y: -70, opacity: 0, duration: 0.6, ease: "power3.out", clearProps: "opacity,transform" });
    gsap.from(".hero .reveal", {
      y: 30, opacity: 0, duration: 0.7, stagger: 0.09,
      delay: 0.1, ease: "power3.out", clearProps: "opacity,transform"
    });
    gsap.from(".hero-photo", {
      scale: 0.85, opacity: 0, duration: 0.9, delay: 0.35, ease: "back.out(1.5)",
      clearProps: "opacity,transform"
    });
    gsap.from(".orbit-icon-inner", {
      opacity: 0, duration: 0.5, stagger: 0.09, delay: 0.8, ease: "power2.out",
      clearProps: "opacity"
    });

    gsap.utils.toArray(".section").forEach(function (sec) {
      gsap.from(sec.children, {
        y: 36, opacity: 0, duration: 0.7, stagger: 0.08, ease: "power3.out",
        immediateRender: false, clearProps: "opacity,transform",
        scrollTrigger: { trigger: sec, start: "top 92%", once: true }
      });
    });

    gsap.from(".skill-card", {
      y: 26, opacity: 0, scale: 0.95, duration: 0.5, stagger: 0.05, ease: "back.out(1.6)",
      immediateRender: false, clearProps: "opacity,transform",
      scrollTrigger: { trigger: ".skills-grid", start: "top 94%", once: true }
    });

    /* If ScrollTrigger ever mis-fires, reveal anything already on screen */
    setTimeout(function () {
      document.querySelectorAll(".section > *, .skill-card").forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.style.opacity = "1";
          el.style.transform = "";
        }
      });
    }, 3000);
  }
})();

/* Pro upgrade: rotating roles, counters, scroll progress */
(function () {
  "use strict";
  var roles = ["MERN Stack Developer", "Next.js Developer", "React Developer",
               "Node.js Developer", "UI Lover & Builder"];
  var el = document.getElementById("roleText");
  if (el) {
    var ri = 0, ci = roles[0].length, deleting = true;
    (function type() {
      var word = roles[ri];
      if (deleting) {
        ci--;
        el.textContent = word.slice(0, ci);
        if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; setTimeout(type, 320); return; }
        setTimeout(type, 38);
      } else {
        word = roles[ri]; ci++;
        el.textContent = word.slice(0, ci);
        if (ci === word.length) { deleting = true; setTimeout(type, 1900); return; }
        setTimeout(type, 72);
      }
    })();
  }

  var bar = document.querySelector(".scroll-progress");
  function progress() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", progress, { passive: true });
  progress();

  var nums = document.querySelectorAll(".stat-num");
  function countUp(node) {
    var target = parseInt(node.getAttribute("data-count"), 10), start = null;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / 1300, 1);
      node.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { countUp(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    nums.forEach(function (n) { io.observe(n); });
  } else {
    nums.forEach(countUp);
  }
})();

/* Contact form — same EmailJS logic as Sahadat's existing portfolio */
(function () {
  var form = document.getElementById("contactForm");
  if (!form || !window.emailjs) return;
  var btn = document.getElementById("sendBtn");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    btn.disabled = true;
    btn.textContent = "Sending...";
    emailjs.sendForm("service_q8hg0bz", "template_ci67spo", form, "CbADfEIWuTORkekOu")
      .then(function () {
        alert("Message sent successfully ✅");
        form.reset();
      })
      .catch(function (error) {
        console.log("EMAIL ERROR:", error);
        alert("Failed to send message ❌");
      })
      .finally(function () {
        btn.disabled = false;
        btn.innerHTML = "Send Message &#9992;";
      });
  });
})();
