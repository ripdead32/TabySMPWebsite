
const serverAddress = "tabysmp.progamer.me";

const copyButtons = document.querySelectorAll(
    "#copy-address, #copy-join"
);

const toast = document.getElementById("toast");
const nav = document.querySelector(".topbar nav");
const navLinks = document.querySelectorAll(".topbar nav a");
const sections = document.querySelectorAll("main section[id]");

let toastTimeout;
let indicator = null;

/* Shows a copy notification */
function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}

/* Copies the server address */
async function copyServerAddress() {
    try {
        await navigator.clipboard.writeText(serverAddress);
        showToast("Server address copied!");
    } catch {
        const input = document.createElement("textarea");

        input.value = serverAddress;
        input.style.position = "fixed";
        input.style.opacity = "0";

        document.body.appendChild(input);

        input.select();
        input.setSelectionRange(0, input.value.length);

        const copied = document.execCommand("copy");

        input.remove();

        showToast(
            copied
                ? "Server address copied!"
                : "Couldn't copy the address."
        );
    }
}

/* Connects the copy buttons */
copyButtons.forEach(button => {
    button.addEventListener("click", copyServerAddress);
});

/* Creates the moving navbar highlight */
if (nav) {
    indicator = document.createElement("div");
    indicator.className = "nav-indicator";
    nav.appendChild(indicator);
}

/* Moves the highlight to a navigation link */
function moveIndicator(link) {
    if (!nav || !indicator || !link || window.innerWidth <= 520) {
        return;
    }

    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();

    indicator.style.width = `${linkRect.width}px`;
    indicator.style.transform =
        `translateX(${linkRect.left - navRect.left}px)`;
}

/* Updates the active navigation link */
function setActiveLink(link) {
    if (!link) return;

    navLinks.forEach(item => {
        const active = item === link;

        item.classList.toggle("active", active);

        if (active) {
            item.setAttribute("aria-current", "location");
        } else {
            item.removeAttribute("aria-current");
        }
    });

    moveIndicator(link);
}

/* Moves the highlight when hovering over a link */
navLinks.forEach(link => {
    link.addEventListener("mouseenter", () => {
        moveIndicator(link);
    });

    link.addEventListener("click", event => {
        const href = link.getAttribute("href");
        const target = href?.startsWith("#")
            ? document.querySelector(href)
            : null;

        if (!target) return;

        event.preventDefault();

        setActiveLink(link);

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        history.replaceState(null, "", href);
    });
});

/* Returns the highlight to the active link */
nav.addEventListener("mouseleave", () => {
    moveIndicator(nav.querySelector("a.active"));
});

/* Updates the active link while scrolling */
function updateActiveSection() {
    if (!sections.length) return;

    const scrollPosition = window.scrollY + window.innerHeight * 0.35;

    let currentSection = sections[0];

    sections.forEach(section => {
        if (section.offsetTop <= scrollPosition) {
            currentSection = section;
        }
    });

    const link = document.querySelector(
        `.topbar nav a[href="#${currentSection.id}"]`
    );

    if (!link) return;

    navLinks.forEach(item => {
        const active = item === link;

        item.classList.toggle("active", active);

        if (active) {
            item.setAttribute("aria-current", "location");
        } else {
            item.removeAttribute("aria-current");
        }
    });

    // Keeps the hovered link highlighted while scrolling
    if (!nav.matches(":hover")) {
        moveIndicator(link);
    }
}

/* Tracks page scrolling */
window.addEventListener("scroll", updateActiveSection, {
    passive: true
});

/* Keeps the highlight in the correct position */
window.addEventListener("resize", () => {
    moveIndicator(nav?.querySelector("a.active"));
});

window.addEventListener("load", () => {
    updateActiveSection();
    moveIndicator(nav?.querySelector("a.active"));
});
