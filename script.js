
document.addEventListener("DOMContentLoaded", function () {

    // MENU NAVIGASI HP
    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector("nav");

    if (menuButton && nav) {
        menuButton.addEventListener("click", function () {
            nav.classList.toggle("show");

            menuButton.textContent =
                nav.classList.contains("show") ? "×" : "☰";
        });

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                nav.classList.remove("show");
                menuButton.textContent = "☰";
            });
        });
    }

    // ANIMASI SAAT SCROLL
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {
            observer.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("show");
        });
    }

    // ANIMASI ANGKA STATISTIK
    const counters = document.querySelectorAll("[data-count]");

    function animateCounter(element) {
        const target = Number(element.dataset.count);
        const decimal = Number(element.dataset.decimal || 0);
        const duration = 1300;
        const start = performance.now();

        function update(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = target * eased;

            element.textContent =
                value.toFixed(decimal).replace(".", ",") +
                (decimal > 0 ? "%" : "");

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    if ("IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        });

        counters.forEach(function (counter) {
            counterObserver.observe(counter);
        });
    }

    // TOMBOL KEMBALI KE ATAS
    const topButton = document.getElementById("backToTop");

    if (topButton) {
        window.addEventListener("scroll", function () {
            topButton.classList.toggle("show", window.scrollY > 300);
        });

        topButton.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

});
