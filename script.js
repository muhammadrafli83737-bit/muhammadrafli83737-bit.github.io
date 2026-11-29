
/* =================================
   PORTOFOLIO MUH. RAFLI
   JAVASCRIPT
================================= */

// MENU NAVIGASI HP

function toggleMenu() {
    const navbar = document.getElementById("navbar");

    if (navbar) {
        navbar.classList.toggle("show");
    }
}

// TUTUP MENU SETELAH LINK DIKLIK

document.addEventListener("DOMContentLoaded", function() {

    const links = document.querySelectorAll("#navbar a");

    links.forEach(function(link) {
        link.addEventListener("click", function() {
            const navbar = document.getElementById("navbar");

            if (navbar) {
                navbar.classList.remove("show");
            }
        });
    });

    console.log("Website Muh. Rafli berhasil dijalankan!");
});
