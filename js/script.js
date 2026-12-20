
/* ==========================================
   DREAMSPACE - ROOM DECOR STUDIO
   JavaScript Functionality
========================================== */

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    menuToggle.textContent = navLinks.classList.contains("show")
        ? "✕"
        : "☰";
});

// CLOSE MOBILE MENU AFTER CLICKING LINK

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
    });
});

// SEARCH PANEL

const searchBtn = document.getElementById("searchBtn");
const searchPanel = document.getElementById("searchPanel");
const closeSearch = document.getElementById("closeSearch");
const siteSearch = document.getElementById("siteSearch");

searchBtn.addEventListener("click", function () {
    searchPanel.classList.toggle("show");

    if (searchPanel.classList.contains("show")) {
        siteSearch.focus();
    }
});

closeSearch.addEventListener("click", function () {
    searchPanel.classList.remove("show");
    siteSearch.value = "";
});

// SEARCH ROOM AND FURNITURE SECTIONS

siteSearch.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        const searchValue = siteSearch.value.toLowerCase().trim();

        if (searchValue === "") {
            alert("Please enter something to search.");
            return;
        }

        const cards = document.querySelectorAll(
            ".space-card, .furniture-card"
        );

        let found = false;

        cards.forEach(function (card) {

            const cardText = card.innerText.toLowerCase();

            if (cardText.includes(searchValue)) {

                card.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                card.style.outline = "2px solid #7C8974";

                setTimeout(function () {
                    card.style.outline = "none";
                }, 2500);

                found = true;
            }

        });

        if (!found) {
            alert("No matching design found. Try another keyword!");
        }

    }

});

// NAVIGATION ACTIVE LINK

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navItems.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});

// FAVORITE BUTTON INTERACTION

const favoriteLink = document.querySelector(
    '.nav-actions a[href="#favorites"]'
);

favoriteLink.addEventListener("click", function () {

    const favoritesSection = document.getElementById("favorites");

    favoritesSection.scrollIntoView({
        behavior: "smooth"
    });

});

// IMAGE LOADING FALLBACK

document.querySelectorAll("img").forEach(function (img) {

    img.addEventListener("error", function () {

        img.style.backgroundColor = "#E9DCCB";
        img.alt = "Room decor image unavailable";

    });

});

console.log("DreamSpace Website Loaded Successfully!");

