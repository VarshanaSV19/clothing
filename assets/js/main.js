/*=========================================================
        LUXE THREADS - SHARED NAVIGATION AND THEME
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {
    // Shared fallback for header controls and mobile-menu text that pre-dates
    // the dark: Tailwind utilities in a few page templates.
    const themeStyles = document.createElement("style");
    themeStyles.textContent = `
        html.dark #mobileMenu { color: #f8fafc; }
        html.dark #mobileMenu h2,
        html.dark #mobileMenu a,
        html.dark #mobileMenu button { color: #f8fafc !important; }
        html.dark #mobileMenu button { background-color: #0f172a; border-color: #334155; }
        html.dark #navbar .lg\\:hidden button { color: #f8fafc; background-color: #0f172a; border-color: #334155; }
        html.dark #navbar p { color: #cbd5e1; }
        html.dark #navbar nav li.group > div a,
        html.dark #navbar nav li.group > div a h3 { color: #f8fafc !important; }
        html.dark #navbar nav li.group > div a p { color: #cbd5e1 !important; }

        /* Keep a continuous hover area between dropdown triggers and links. */
        #navbar nav li.group > div {
            margin-top: 0 !important;
            z-index: 100000 !important;
            pointer-events: auto;
        }
    `;
    document.head.appendChild(themeStyles);

    const navbar = document.getElementById("navbar");
    const mobileMenu = document.getElementById("mobileMenu");
    const menuButtons = document.querySelectorAll("#menuBtn, #menuToggle, #closeMenu");

    function updateNavbar() {
        if (!navbar) return;

        const isDark = document.documentElement.classList.contains("dark");
        const isScrolled = window.scrollY > 80;

        navbar.classList.toggle("backdrop-blur-xl", isScrolled);
        navbar.classList.toggle("shadow-xl", isScrolled);
        navbar.classList.toggle("border-b", isScrolled);
        navbar.classList.toggle("bg-white/90", isScrolled && !isDark);
        navbar.classList.toggle("border-slate-200", isScrolled && !isDark);
        navbar.classList.toggle("bg-slate-950/90", isScrolled && isDark);
        navbar.classList.toggle("border-slate-800", isScrolled && isDark);
    }

    function setMobileMenu(open) {
        if (!mobileMenu) return;

        mobileMenu.style.right = open ? "0" : "-100%";
        document.body.style.overflow = open ? "hidden" : "";
        menuButtons.forEach((button) => button.setAttribute("aria-expanded", String(open)));
    }

    menuButtons.forEach((button) => {
        button.setAttribute("aria-controls", "mobileMenu");
        button.setAttribute("aria-expanded", "false");
        button.addEventListener("click", () => {
            const isOpen = mobileMenu && mobileMenu.style.right === "0px";
            setMobileMenu(!isOpen);
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setMobileMenu(false);
    });

    // Every navbar uses the correct relative URL, whether it is on the home
    // page or in /pages. This also fixes older duplicated header markup.
    const isPageFile = /\/pages\//i.test(window.location.pathname.replace(/\\/g, "/"));
    const routePrefix = isPageFile ? "" : "pages/";
    const homeRoute = isPageFile ? "../index.html" : "index.html";
    const routes = {
        "men's boutique": homeRoute,
        "women's boutique": `${routePrefix}home-2.html`,
        about: `${routePrefix}about.html`,
        services: `${routePrefix}services.html`,
        "service details": `${routePrefix}service-details.html`,
        blog: `${routePrefix}blog.html`,
        "blog details": `${routePrefix}blog-details.html`,
        "coming soon": `${routePrefix}coming-soon.html`,
        contact: `${routePrefix}contact.html`,
        login: `${routePrefix}login.html`
    };

    document.querySelectorAll("#navbar a, #mobileMenu a").forEach((link) => {
        const label = (link.querySelector("h3")?.textContent || link.textContent)
            .replace(/\s+/g, " ")
            .trim()
            .toLowerCase();
        if (routes[label]) link.href = routes[label];
    });

    // Connect page CTAs to the closest matching page that currently exists in
    // the site. Form controls and menu/theme buttons keep their own behavior.
    const ctaRoutes = {
        "explore": routes.services,
        "explore collection": routes.services,
        "shop": routes.services,
        "discover services": routes.services,
        "view services": routes.services,
        "read more": routes["blog details"],
        "view all articles": routes.blog,
        "notify me": routes["coming soon"],
        "contact us": routes.contact,
        "get in touch": routes.contact
    };

    document.querySelectorAll('a[href="#"], button:not([id])').forEach((control) => {
        if (control.closest("form")) return;

        const label = control.textContent.replace(/\s+/g, " ").trim().toLowerCase();
        const destination = control.querySelector(".fa-cart-shopping")
            ? routes.login
            : ctaRoutes[label];

        if (!destination) return;

        if (control.tagName === "A") {
            control.href = destination;
        } else {
            control.type = "button";
            control.setAttribute("aria-label", label || "Open related page");
            control.addEventListener("click", () => window.location.assign(destination));
        }
    });

    function toggleTheme() {
        document.documentElement.classList.toggle("dark");
        localStorage.setItem(
            "theme",
            document.documentElement.classList.contains("dark") ? "dark" : "light"
        );
        updateNavbar();
    }

    if (localStorage.getItem("theme") === "dark") {
        document.documentElement.classList.add("dark");
    } else {
        document.documentElement.classList.remove("dark");
    }

    // Some pages include more than one theme control. Bind each one so the
    // header and the control inside the open mobile drawer both work.
    document.querySelectorAll("#themeToggle, #mobileThemeToggle").forEach((button) => {
        button.addEventListener("click", toggleTheme);
    });

    const rtlButtons = document.querySelectorAll("#rtlToggle, #mobileRtlToggle");
    function updateDirectionText() {
        document.querySelectorAll("#directionText, #mobileDirectionText").forEach((item) => {
            item.textContent = document.documentElement.dir.toUpperCase();
        });
    }
    function toggleDirection() {
        document.documentElement.dir = document.documentElement.dir === "rtl" ? "ltr" : "rtl";
        localStorage.setItem("direction", document.documentElement.dir);
        updateDirectionText();
    }
    document.documentElement.dir = localStorage.getItem("direction") || "ltr";
    rtlButtons.forEach((button) => button.addEventListener("click", toggleDirection));

    window.addEventListener("scroll", updateNavbar);
    updateDirectionText();
    updateNavbar();
});
