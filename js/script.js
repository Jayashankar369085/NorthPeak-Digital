/*==================================================
        NORTHPEAK DIGITAL
        Main JavaScript
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=========================
        STICKY NAVBAR
    =========================*/

    const navbar = document.querySelector(".custom-navbar");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 60) {

            navbar.style.background = "rgba(8,20,32,.95)";
            navbar.style.padding = "10px 0";
            navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";

        } else {

            navbar.style.background = "rgba(8,20,32,.75)";
            navbar.style.padding = "14px 0";
            navbar.style.boxShadow = "none";

        }

    });




    /*=========================
        ACTIVE NAVIGATION
    =========================*/

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 120;
            const height = section.offsetHeight;

            if (window.scrollY >= top) {
                current = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });




    /*=========================
        SMOOTH SCROLL
    =========================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (!target) return;

            e.preventDefault();

            window.scrollTo({

                top: target.offsetTop - 70,

                behavior: "smooth"

            });

        });

    });




    /*=========================
        BACK TO TOP BUTTON
    =========================*/

    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });




    /*=========================
        COUNTER ANIMATION
    =========================*/

    const counters = document.querySelectorAll(".counter-card h2");

    let counterStarted = false;

    function animateCounters() {

        if (counterStarted) return;

        const trigger = document.querySelector(".results");

        if (!trigger) return;

        if (window.scrollY + window.innerHeight > trigger.offsetTop + 100) {

            counterStarted = true;

            counters.forEach(counter => {

                const text = counter.innerText;

                const target = parseInt(text.replace(/\D/g, ""));

                const suffix = text.replace(/[0-9]/g, "");

                let count = 0;

                const increment = Math.ceil(target / 80);

                const timer = setInterval(() => {

                    count += increment;

                    if (count >= target) {

                        counter.innerText = target + suffix;
                        clearInterval(timer);

                    } else {

                        counter.innerText = count + suffix;

                    }

                }, 25);

            });

        }

    }

    window.addEventListener("scroll", animateCounters);




    /*=========================
        SCROLL REVEAL
    =========================*/

    const revealElements = document.querySelectorAll(

        ".service-card,.counter-card,.testimonial-card,.price-card,.info-box,.glass-panel"

    );

    function reveal() {

        revealElements.forEach(element => {

            const position = element.getBoundingClientRect().top;

            const screen = window.innerHeight - 100;

            if (position < screen) {

                element.style.opacity = "1";
                element.style.transform = "translateY(0)";

            }

        });

    }

    reveal();

    window.addEventListener("scroll", reveal);




    /*=========================
        CONTACT FORM
    =========================*/

    const form = document.getElementById("contactForm");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const company = document.getElementById("company").value.trim();
            const message = document.getElementById("message").value.trim();

            const output = document.getElementById("formMessage");

            if (!name || !email || !company || !message) {

                output.style.color = "#ff5f5f";
                output.innerHTML = "Please fill in all fields.";

                return;

            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(email)) {

                output.style.color = "#ff5f5f";
                output.innerHTML = "Please enter a valid email address.";

                return;

            }

            output.style.color = "#69E781";
            output.innerHTML = "✅ Thank you! Your message has been sent.";

            form.reset();

        });

    }




    /*=========================
        FLOATING HERO CARD
    =========================*/

    const dashboard = document.querySelector(".dashboard");

    if (dashboard) {

        window.addEventListener("mousemove", (e) => {

            const x = (window.innerWidth / 2 - e.clientX) / 40;
            const y = (window.innerHeight / 2 - e.clientY) / 40;

            dashboard.style.transform =
                `rotateY(${-x}deg) rotateX(${y}deg)`;

        });

        window.addEventListener("mouseleave", () => {

            dashboard.style.transform = "rotateY(0deg) rotateX(0deg)";

        });

    }




    /*=========================
        PRELOADER (OPTIONAL)
    =========================*/

    window.addEventListener("load", () => {

        document.body.classList.add("loaded");

    });

});