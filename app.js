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
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };
  menuToggle.addEventListener("click", () => {
    setMenu(!mobileNav.classList.contains("open"));
  });
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  // Hero slideshow
  const slides = Array.from(document.querySelectorAll(".slide"));
  const dots = Array.from(document.querySelectorAll(".hero-dot"));
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  let current = 0;
  let timer;

  const showSlide = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === current));
    dots.forEach((d, i) => {
      d.classList.toggle("active", i === current);
      d.setAttribute("aria-current", i === current ? "true" : "false");
    });
  };

  const resetTimer = () => {
    clearInterval(timer);
    timer = setInterval(() => showSlide(current + 1), 6500);
  };

  prevBtn.addEventListener("click", () => {
    showSlide(current - 1);
    resetTimer();
  });
  nextBtn.addEventListener("click", () => {
    showSlide(current + 1);
    resetTimer();
  });
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      showSlide(i);
      resetTimer();
    });
  });
  resetTimer();

  // Reveal on scroll
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCaption");
  const lbClose = document.getElementById("lightboxClose");

  const openLightbox = (src, caption) => {
    lbImg.src = src;
    lbImg.alt = caption || "Akshiti Roychowdhury performance photograph";
    lbCap.textContent = caption || "";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(el.dataset.lightbox, el.dataset.caption || "");
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });

  // Contact form submission via mailto
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const inquiry = form.elements.inquiry.value.trim() || "Portfolio Inquiry";
    const message = form.elements.message.value.trim();
    const subject = encodeURIComponent(`[ART Website] ${inquiry} — ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nInquiry Type: ${inquiry}\n\n${message}`);
    window.location.href = `mailto:akshroychowdhury18@gmail.com?subject=${subject}&body=${body}`;
    status.textContent = `Thank you${name ? ", " + name : ""}. Opening your email app to send to akshroychowdhury18@gmail.com.`;
    form.reset();
  });
})();
