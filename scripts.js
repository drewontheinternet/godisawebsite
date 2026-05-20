/* =========================
   HAMBURGER MENU
========================= */

const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".rightHeader");

if (hamburger && nav) {

    hamburger.addEventListener("click", () => {

        nav.classList.toggle("active");

        if (nav.classList.contains("active")) {
            hamburger.innerHTML = "✕";
        } else {
            hamburger.innerHTML = "☰";
        }

    });

}

/* =========================
   PAGE TRANSITIONS
========================= */

const links = document.querySelectorAll("a");

links.forEach(link => {

    // Ignore external links
    if (link.hostname !== window.location.hostname) return;

    link.addEventListener("click", (e) => {

        e.preventDefault();

        const href = link.href;

        document.body.classList.add("fade-out");

        setTimeout(() => {
            window.location.href = href;
        }, 400);

    });

});

/* =========================
   CAMCORDER TIMESTAMP
========================= */

const timestamp = document.querySelector(".timestamp");

if (timestamp) {

    function updateTimestamp() {

        const now = new Date();

        const options = {
            month: "2-digit",
            day: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
        };

        timestamp.textContent =
            now.toLocaleString("en-US", options)
                .replace(",", "");

    }

    updateTimestamp();

    setInterval(updateTimestamp, 1000);

}