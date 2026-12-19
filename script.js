document.addEventListener("DOMContentLoaded", () => {
  // 1. Typewriter / Typing Effect
  const words = ["Frontend Web Developer", "Responsive UI Builder", "Web Designer"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    // Apne HTML me span ID 'typed-text' ya 'typewriter' dono me se koi bhi rakhein
    const typewriterElement = document.getElementById("typed-text") || document.getElementById("typewriter");

    if (!typewriterElement) return;

    const currentWord = words[wordIndex];

    if (isDeleting) {
      typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 40 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
      speed = 2000; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      speed = 500; // Pause before next word
    }

    setTimeout(typeEffect, speed);
  }

  // Start Typewriter
  typeEffect();

  // 2. Dark / Light Theme Toggle (Safely Wrapped)
  const themeToggleBtn = document.getElementById("themeToggle");
  if (themeToggleBtn) {
    const themeIcon = themeToggleBtn.querySelector("i");

    themeToggleBtn.addEventListener("click", () => {
      const isLight = document.body.getAttribute("data-theme") === "light";
      if (isLight) {
        document.body.removeAttribute("data-theme");
        if (themeIcon) themeIcon.className = "fa-solid fa-sun";
      } else {
        document.body.setAttribute("data-theme", "light");
        if (themeIcon) themeIcon.className = "fa-solid fa-moon";
      }
    });
  }

  // 3. Smooth Scroll To Top
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // 4. Animate Progress Bars
  const progressFills = document.querySelectorAll(".progress-fill");
  if (progressFills.length > 0) {
    setTimeout(() => {
      progressFills.forEach((fill) => {
        const targetWidth = fill.getAttribute("data-progress");
        if (targetWidth) fill.style.width = targetWidth;
      });
    }, 200);
  }

  // 5. Contact Form Validation
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const nameInput = document.getElementById("nameInput");
    const emailInput = document.getElementById("emailInput");
    const messageInput = document.getElementById("messageInput");

    const nameGroup = document.getElementById("nameGroup");
    const emailGroup = document.getElementById("emailGroup");
    const messageGroup = document.getElementById("messageGroup");

    const isValidEmail = (email) => {
      const re = /^[\^\s@]+@[\^\s@]+\.[\^\s@]+$/;
      return re.test(String(email).toLowerCase());
    };

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      // Validate Name
      if (nameInput && nameGroup) {
        if (nameInput.value.trim() === "") {
          nameGroup.classList.add("error");
          isValid = false;
        } else {
          nameGroup.classList.remove("error");
        }
      }

      // Validate Email
      if (emailInput && emailGroup) {
        if (emailInput.value.trim() === "" || !isValidEmail(emailInput.value.trim())) {
          emailGroup.classList.add("error");
          isValid = false;
        } else {
          emailGroup.classList.remove("error");
        }
      }

      // Validate Message
      if (messageInput && messageGroup) {
        if (messageInput.value.trim() === "") {
          messageGroup.classList.add("error");
          isValid = false;
        } else {
          messageGroup.classList.remove("error");
        }
      }

      if (isValid) {
        alert("Thank you! Your message has been sent successfully.");
        contactForm.reset();
      }
    });

    // Clear error on typing
    [nameInput, emailInput, messageInput].forEach((input) => {
      if (input) {
        input.addEventListener("input", () => {
          if (input.parentElement) {
            input.parentElement.classList.remove("error");
          }
        });
      }
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  // ----------------------------------------------------
  // 1. Typewriter / Typing Effect
  // ----------------------------------------------------
  const words = [
    "Frontend Web Developer",
    "Bootstrap & jQuery Specialist",
    "Responsive Website Designer",
    "HTML5, CSS3 & JS Developer"
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    // Check both possible IDs so it never fails
    const typingElement = document.getElementById("typing-text") || document.getElementById("typewriter");

    if (!typingElement) {
      setTimeout(typeEffect, 200);
      return;
    }

    const currentWord = words[wordIndex];

    if (isDeleting) {
      typingElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 1800; // Text pause delay
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 300;
    }

    setTimeout(typeEffect, typeSpeed);
  }

  // Start Typing Effect
  typeEffect();

  // ----------------------------------------------------
  // 2. Theme Toggle (Dark / Light Mode)
  // ----------------------------------------------------
  const themeToggleBtn = document.getElementById("themeToggle");
  if (themeToggleBtn) {
    const themeIcon = themeToggleBtn.querySelector("i") || document.getElementById("theme-icon");

    themeToggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      const isLight = document.body.classList.contains("light-mode") || document.body.getAttribute("data-theme") === "light";

      if (isLight) {
        document.body.setAttribute("data-theme", "light");
        if (themeIcon) {
          if (themeIcon.tagName === "I") themeIcon.className = "fa-solid fa-sun";
          else themeIcon.textContent = "☀️";
        }
      } else {
        document.body.removeAttribute("data-theme");
        if (themeIcon) {
          if (themeIcon.tagName === "I") themeIcon.className = "fa-solid fa-moon";
          else themeIcon.textContent = "🌙";
        }
      }
    });
  }

  // ----------------------------------------------------
  // 3. Scroll To Top & Active Nav Highlighting
  // ----------------------------------------------------
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const sections = document.querySelectorAll("main[id], section[id]");
  const navLinks = document.querySelectorAll(".nav-links a, .nav-link");

  window.addEventListener("scroll", () => {
    // Scroll Top Button Visibility
    if (scrollTopBtn) {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add("show");
      } else {
        scrollTopBtn.classList.remove("show");
      }
    }

    // Active Navigation Highlight
    let currentSectionId = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 150;
      if (window.scrollY >= sectionTop) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSectionId}`) {
        link.classList.add("active");
      }
    });
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // ----------------------------------------------------
  // 4. Skills Progress Bar Animation
  // ----------------------------------------------------
  const progressFills = document.querySelectorAll(".progress-fill");

  const animateSkills = () => {
    progressFills.forEach((fill) => {
      const targetWidth = fill.getAttribute("data-progress");
      const rect = fill.getBoundingClientRect();

      if (targetWidth && rect.top < window.innerHeight - 50 && rect.bottom >= 0) {
        fill.style.width = targetWidth;
      }
    });
  };

  window.addEventListener("scroll", animateSkills);
  animateSkills(); // Initial check

  // ----------------------------------------------------
  // 5. Card Intersection Observer
  // ----------------------------------------------------
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  });

  document.querySelectorAll(".skill-card").forEach((card) => {
    observer.observe(card);
  });

  // ----------------------------------------------------
  // 6. Contact Form Validation
  // ----------------------------------------------------
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const nameInput = document.getElementById("nameInput");
    const emailInput = document.getElementById("emailInput");
    const messageInput = document.getElementById("messageInput");

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      const validateField = (input, condition) => {
        if (!input) return;
        if (!condition) {
          input.style.borderColor = "#ff4d4d";
          isValid = false;
        } else {
          input.style.borderColor = "";
        }
      };

      if (nameInput) validateField(nameInput, nameInput.value.trim() !== "");
      if (emailInput) validateField(emailInput, emailInput.value.trim() !== "" && emailInput.value.includes("@"));
      if (messageInput) validateField(messageInput, messageInput.value.trim() !== "");

      if (isValid) {
        alert("Thank you! Your message has been submitted successfully.");
        contactForm.reset();
      }
    });
  }
});
const form = document.getElementById('contactForm');
    const successMsg = document.getElementById('successMsg');

    form.addEventListener('submit', function(event) {
      // Form ko default reload hone se roknay ke liye
      event.preventDefault();

      // Yahan aap backend/API Call kar sakte hain

      // Success message show karna
      successMsg.style.display = 'block';

      // Form ke fields ko khali karna
      form.reset();

      // 4 seconds baad message auto hide karna
      setTimeout(() => {
        successMsg.style.display = 'none';
      }, 4000);
    });
    document.addEventListener("DOMContentLoaded", () => {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-links a');
    const icon = hamburgerBtn.querySelector('i');

    // Toggle menu dropdown
    hamburgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        
        // Icon change effect (Bars to X mark)
        if (navMenu.classList.contains('open')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on clicking any link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });
});