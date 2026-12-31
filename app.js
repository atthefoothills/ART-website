(() => {
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  // Sticky header contrast switch
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile navigation
  const setMenu = (open) => {
    mobileNav.classList.toggle("open", open);
    mobileNav.inert = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };
  menuToggle.addEventListener("click", () => {
    setMenu(!mobileNav.classList.contains("open"));
  });
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileNav.classList.contains("open")) { setMenu(false); menuToggle.focus(); }
  });
  window.matchMedia("(min-width:1101px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  // Hero slideshow
  const slides = Array.from(document.querySelectorAll(".slide"));
  const dots = Array.from(document.querySelectorAll(".hero-dot"));
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  let current = 0;
  const heroCredit = document.getElementById("heroCredit");

  const showSlide = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => { s.classList.toggle("active", i === current); s.setAttribute("aria-hidden", String(i !== current)); });
    if (heroCredit) heroCredit.textContent = slides[current].dataset.credit || "Photography archive: @art.arcodissi";
    dots.forEach((d, i) => {
      d.classList.toggle("active", i === current);
      d.setAttribute("aria-current", i === current ? "true" : "false");
    });
  };


  if (slides.length) {
  prevBtn.addEventListener("click", () => {
    showSlide(current - 1);
  });
  nextBtn.addEventListener("click", () => {
    showSlide(current + 1);
  });
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      showSlide(i);
      });
  });
  showSlide(0);
  const pause=document.getElementById("pauseSlide");
  let timer=null;
  const stop=()=>{clearInterval(timer);timer=null;if(pause){pause.textContent="▶";pause.setAttribute("aria-label","Play slideshow");}};
  const play=()=>{stop();timer=setInterval(()=>showSlide(current+1),6500);if(pause){pause.textContent="Ⅱ";pause.setAttribute("aria-label","Pause slideshow");}};
  pause?.addEventListener("click",()=>timer?stop():play());
  if(pause&&!matchMedia("(prefers-reduced-motion: reduce)").matches)play();else stop();
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();});
  const hero=document.querySelector(".hero");
  let startX=0,startY=0;
  hero?.addEventListener("touchstart",e=>{startX=e.changedTouches[0].clientX;startY=e.changedTouches[0].clientY;},{passive:true});
  hero?.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.2){stop();showSlide(current+(dx<0?1:-1));}},{passive:true});
  hero?.addEventListener("focusin",e=>{if(e.target!==pause)stop();});
  document.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")showSlide(current-1);if(e.key==="ArrowRight")showSlide(current+1);});
  }

  // Reveal on scroll
  const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  ) : null;
  document.querySelectorAll(".reveal").forEach((el) => io ? io.observe(el) : el.classList.add("visible"));

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCaption");
  const lbClose = document.getElementById("lightboxClose");

  let lightboxTrigger;
  const openLightbox = (src, caption, trigger) => {
    lightboxTrigger = trigger;
    lbImg.src = src;
    lbImg.alt = caption || "Akshiti Roychowdhury performance photograph";
    lbCap.textContent = caption || "";
    lightbox.classList.add("open");
    lightbox.inert = false;
    document.querySelector("main").inert = true;
    header.inert = true;
    lbClose.focus();
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.inert = true;
    document.querySelector("main").inert = false;
    header.inert = false;
    lightboxTrigger?.focus();
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(el.dataset.lightbox, el.dataset.caption || "", el);
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab" && lightbox.classList.contains("open")) { e.preventDefault(); lbClose.focus(); }
    if (e.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });

  // Contact form submission via mailto
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const inquiry = form.elements.inquiry.value.trim() || "Portfolio Inquiry";
    const message = form.elements.message.value.trim();
    const subject = encodeURIComponent(`[ART Website] ${inquiry} — ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nInquiry Type: ${inquiry}\n\n${message}`);
    window.location.href = `mailto:akshroychowdhury18@gmail.com?subject=${subject}&body=${body}`;
    status.textContent = `Thank you${name ? ", " + name : ""}. Opening your email app to send to akshroychowdhury18@gmail.com.`;
    // Keep the draft in case the device has no mail app.
  });
})();
