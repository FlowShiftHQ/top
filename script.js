// Fade-in on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
});

document.querySelectorAll(".section, .feature-card, .why-card, .how-step, .test-card, .final-cta")
    .forEach(el => observer.observe(el));


// Glow hover effect for CTA buttons
const buttons = document.querySelectorAll(".cta-main, .cta-secondary, .header-cta");

buttons.forEach(btn => {
    btn.addEventListener("mouseenter", () => {
        btn.style.boxShadow = "0 0 18px rgba(0,255,200,0.55)";
        btn.style.transform = "scale(1.05)";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.boxShadow = "none";
        btn.style.transform = "scale(1)";
    });
});


// Soft parallax effect for hero background
window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    document.querySelector(".hero").style.backgroundPositionY = `${scrollY * 0.2}px`;
});


// Smooth scroll for internal anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});
