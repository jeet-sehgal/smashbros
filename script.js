window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");
  loader.classList.add("hide");
});

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('nav');
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
const phrases = [
    "Delicious Food",
    "Cooked To Perfection",
    "Unique Taste",
    "Make People Together"
  ];

  const el = document.getElementById("typed-text");
  let phraseIndex = 0;
  let letterIndex = 0;
  let isDeleting = false;

  function type() {
    const currentPhrase = phrases[phraseIndex];
    const currentText = currentPhrase.substring(0, letterIndex);
    el.textContent = currentText;

    if (!isDeleting && letterIndex < currentPhrase.length) {
      letterIndex++;
      setTimeout(type, 100); // typing speed
    } else if (isDeleting && letterIndex > 0) {
      letterIndex--;
      setTimeout(type, 50); // deleting speed
    } else {
      isDeleting = !isDeleting;
      if (!isDeleting) {
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
      setTimeout(type, 1000); // pause before typing next
    }
  }

  type();
gsap.from(".hero", {
  scale: 0,
  duration: 1,
  ease: "back.out(1.7)",
  transformOrigin: "center",
});

gsap.from(".hero .write", {
  x: 20,
  opacity: 0,
  duration: 1,
  delay: 1,
  ease: "power2.out"
});
gsap.to(".floating-burger", {
  y: -60,
  rotation:30,
  repeat: -1,
  yoyo: true,
  duration: 2,
  ease: "sine.inOut",
   pointerEvents: "none",
});

gsap.to(".floating-chili", {
  y: -60,
  rotation:-30,

  repeat: -1,
  yoyo: true,
  duration: 2,
  ease: "sine.inOut",
   pointerEvents: "none",
});

gsap.from(".menuItems .mItem", {
  scrollTrigger: {
    trigger: ".menuItems",
    start: "top 30%",
    end: "bottom 20%",
    toggleActions: "play reverse play reverse", // replay every time
    markers: false,
    scrub: false
  },
  opacity: 0,
  y: 50,
  scale: 0.95,
  duration: 0.8,
  ease: "power2.out",
  stagger: 0.2
});
gsap.to(".locationGifCar", {
    x: "70vw", // move 200px to the right
    scrollTrigger: {
      trigger: ".locationGifCar",
      start: "top 80%",
      end: "top 30%",
      scrub: 2,

      
    }
  });

    gsap.from(".contactLink", {
    scrollTrigger: {
      trigger: ".footLinks",
      start: "top 95%",
      end: "top 50%",
      toggleActions: "play reverse play reverse",
      markers:false
    },
    opacity: 0,
    scale: 0,
    y: 10,
    delay:.3,
    duration: 1.5,
    ease: "back.out(1.7)",
    stagger: 0.15 // animate one-by-one
  });