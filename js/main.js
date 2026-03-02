gsap.registerPlugin(ScrollTrigger);

// Menu Mobile
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  const navLinks = document.querySelectorAll(".nav-links a");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("nav-active");
      toggle.classList.toggle("toggle-active");
    });

    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("nav-active");
        toggle.classList.remove("toggle-active");
      });
    });
  }
});

// Animações GSAP
window.addEventListener("DOMContentLoaded", () => {
  // Fade Up
  gsap.utils.toArray(".fade-up").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });
  });

  // Fade Left
  gsap.utils.toArray(".fade-left").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });
  });

  // Fade Right
  gsap.utils.toArray(".fade-right").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });
  });

  // Zoom Soft
  gsap.utils.toArray(".zoom-soft").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      scale: 1,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });
  });

  // Contador de Estatísticas
  const animateCounter = (element, target) => {
    gsap.to(element, {
      innerText: target,
      duration: 2,
      ease: "power1.out",
      snap: { innerText: 1 },
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        once: true,
      },
      onUpdate: function() {
        const value = Math.ceil(this.targets()[0].innerText);
        if (target >= 1000000) {
          element.innerText = `+${Math.floor(value / 1000000)}M`;
        } else if (target >= 1000) {
          element.innerText = `+${Math.floor(value / 1000)}K`;
        } else {
          element.innerText = value;
        }
      }
    });
  };

  // Animar números das estatísticas
  const statNumbers = document.querySelectorAll(".stat-number");
  statNumbers.forEach((stat) => {
    const text = stat.textContent;
    let target = 0;
    
    if (text.includes("M")) {
      target = parseInt(text.replace(/\D/g, "")) * 1000000;
    } else if (text.includes("K")) {
      target = parseInt(text.replace(/\D/g, "")) * 1000;
    } else {
      target = parseInt(text.replace(/\D/g, ""));
    }
    
    stat.textContent = "0";
    animateCounter(stat, target);
  });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  });
});
