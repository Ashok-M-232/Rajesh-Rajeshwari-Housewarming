
/* =========================
   LOADER + HERO START
========================= */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.pointerEvents = "none";

        setTimeout(() => {

            loader.style.display = "none";

            // 🔥 START HERO ANIMATION AFTER LOADER
            playHeroAnimation();

        }, 600);

    }, 1500);

});


/* =========================
   HERO ANIMATION (NEW PREMIUM)
========================= */

function playHeroAnimation(){

    const tl = gsap.timeline({ delay: 0.2 });

    tl.from(".ganesha", {
        y: -30,
        opacity: 0,
        scale: 0.85,
        duration: 1,
        ease: "power3.out"
    })

    .from(".blessing", {
        y: 20,
        opacity: 0,
        duration: 0.6
    }, "-=0.5")

    .from(".hero h1", {
        y: 30,
        opacity: 0,
        duration: 0.6
    }, "-=0.3")

    .from(".hero h2", {
        y: 30,
        opacity: 0,
        duration: 0.6
    }, "-=0.3")

    .from(".hero-divider", {
        scaleX: 0,
        opacity: 0,
        duration: 0.5
    }, "-=0.2")

    .from(".subtitle", {
        y: 20,
        opacity: 0,
        duration: 0.5
    }, "-=0.2")

    .from(".family-name", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out"
    }, "-=0.2")

    .from(".welcome-message", {
        y: 20,
        opacity: 0,
        duration: 0.5
    }, "-=0.2")

    .from(".primary-btn", {
        scale: 0.8,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(1.7)"
    }, "-=0.2")

    .from(".scroll-indicator", {
        opacity: 0,
        y: 15,
        duration: 0.5
    }, "-=0.2");

}


/* =========================
   COUNTDOWN
========================= */

const eventDate = new Date("June 22, 2026 06:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const distance = eventDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    if (daysEl && hoursEl && minutesEl && secondsEl) {
        daysEl.textContent = days;
        hoursEl.textContent = hours;
        minutesEl.textContent = minutes;
        secondsEl.textContent = seconds;
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* =========================
   SURPRISE MODAL
========================= */

const modal = document.getElementById("galleryModal");
const openBtn = document.getElementById("openGalleryBtn");
const closeBtn = document.getElementById("closeModal");
const steps = document.querySelectorAll(".gallery-step");
const nextBtns = document.querySelectorAll(".next-btn");

let currentStep = 0;

if (openBtn) {

    openBtn.addEventListener("click", () => {

        modal.classList.add("active");

        currentStep = 0;

        steps.forEach(step => step.classList.remove("active"));
        steps[0].classList.add("active");

    });

}

if (closeBtn) {

    closeBtn.addEventListener("click", () => {
        modal.classList.remove("active");
    });

}

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});

nextBtns.forEach(btn => {
    btn.addEventListener("click", () => {

        steps[currentStep].classList.remove("active");
        currentStep++;

        if (currentStep < steps.length) {
            steps[currentStep].classList.add("active");
        }

    });
});


/* =========================
   BACK TO TOP
========================= */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}


/* =========================
   SCROLL PROGRESS
========================= */

const progressBar = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    if (progressBar) {
        progressBar.style.width = progress + "%";
    }

});


/* =========================
   MUSIC BUTTON
========================= */

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

let musicPlaying = false;

if (musicBtn && bgMusic) {

    musicBtn.addEventListener("click", () => {

        if (!musicPlaying) {
            bgMusic.play();
            musicPlaying = true;
            musicBtn.innerHTML = "🔊";
        } else {
            bgMusic.pause();
            musicPlaying = false;
            musicBtn.innerHTML = "🎵";
        }

    });

}


/* =========================
   TOAST
========================= */

const toast = document.getElementById("welcomeToast");

setTimeout(() => {
    if (toast) toast.classList.add("show");
}, 2500);


/* =========================
   GSAP OTHER SECTIONS
========================= */

if (typeof gsap !== "undefined") {

    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".building-image", {
        scrollTrigger: ".building-image",
        scale: 0.85,
        opacity: 0,
        duration: 1.2
    });

    gsap.utils.toArray(".location-card").forEach(card => {
        gsap.from(card, {
            scrollTrigger: card,
            y: 40,
            opacity: 0,
            duration: 0.8
        });
    });

    gsap.from(".venue-card", {
        scrollTrigger: ".venue-card",
        y: 40,
        opacity: 0,
        duration: 1
    });

    gsap.from(".surprise-card", {
        scrollTrigger: ".surprise-card",
        scale: 0.9,
        opacity: 0,
        duration: 1
    });

    gsap.from(".family-card", {
        scrollTrigger: ".family-card",
        y: 40,
        opacity: 0,
        duration: 1
    });

}