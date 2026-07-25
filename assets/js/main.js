/*=========================================================
        LUXE THREADS - SHARED NAVIGATION AND THEME
=========================================================*/

// This file is loaded directly after the header. Convert legacy Services and
// Blog dropdown markup immediately, before the browser can paint it.
(() => {
    const isPageFile = /\/pages\//i.test(window.location.pathname.replace(/\\/g, "/"));
    const routePrefix = isPageFile ? "" : "pages/";

    document.querySelectorAll("#navbar nav li.group").forEach((item) => {
        const label = item.querySelector("button")?.textContent.replace(/\s+/g, " ").trim();
        const href = label === "Services"
            ? `${routePrefix}services.html`
            : label === "Blog"
                ? `${routePrefix}blog.html`
                : null;
        if (!href) return;

        const link = document.createElement("a");
        link.href = href;
        link.textContent = label;
        link.className = "font-medium text-slate-700 transition hover:text-black dark:text-gray-200";

        const replacement = document.createElement("li");
        replacement.appendChild(link);
        item.replaceWith(replacement);
    });
})();

document.addEventListener("DOMContentLoaded", () => {
    // Shared fallback for header controls and mobile-menu text that pre-dates
    // the dark: Tailwind utilities in a few page templates.
    const themeStyles = document.createElement("style");
    themeStyles.textContent = `
        html.dark,
        html.dark body { background-color: #000 !important; }
        html.dark #navbar,
        html.dark #mobileMenu,
        html.dark body > section { background-color: #000 !important; }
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
        home: homeRoute,
        "men's boutique": homeRoute,
        "women's boutique": `${routePrefix}home-2.html`,
        about: `${routePrefix}about.html`,
        "about us": `${routePrefix}about.html`,
        services: `${routePrefix}services.html`,
        "service details": `${routePrefix}service-details.html`,
        blog: `${routePrefix}blog.html`,
        "blog details": `${routePrefix}blog-details.html`,
        "coming soon": `${routePrefix}coming-soon.html`,
        contact: `${routePrefix}contact.html`,
        login: `${routePrefix}login.html`,
        "view lookbook": `${routePrefix}lookbook.html`,
        "explore collection": `${routePrefix}shop.html`,
        "new arrivals": `${routePrefix}new-arrivals.html`,
        "notify me": `${routePrefix}notify.html`,
        "size guide": `${routePrefix}resources.html?topic=size-guide`,
        "shipping information": `${routePrefix}resources.html?topic=shipping`,
        "returns & exchanges": `${routePrefix}resources.html?topic=returns`,
        faqs: `${routePrefix}resources.html?topic=faqs`,
        "privacy policy": `${routePrefix}resources.html?topic=privacy`,
        "cookie policy": `${routePrefix}resources.html?topic=cookies`,
        "terms & conditions": `${routePrefix}resources.html?topic=terms`,
        "style guide": `${routePrefix}resources.html?topic=style-guide`,
        trends: `${routePrefix}blog.html`,
        wardrobe: `${routePrefix}blog.html`,
        "men's fashion": `${routePrefix}blog.html`
    };

    // Services and Blog are single destinations. Replace only those legacy
    // dropdowns, leaving the Home dropdown and the remaining navigation intact.
    document.querySelectorAll("#navbar nav li.group").forEach((item) => {
        const label = item.querySelector("button")?.textContent.replace(/\s+/g, " ").trim();
        const destination = label === "Services" ? routes.services : label === "Blog" ? routes.blog : null;
        if (!destination) return;

        const link = document.createElement("a");
        link.href = destination;
        link.textContent = label;
        link.className = "font-medium text-slate-700 transition hover:text-black dark:text-gray-200";

        const replacement = document.createElement("li");
        replacement.appendChild(link);
        item.replaceWith(replacement);
    });

    // The logo is present on every page. Give the complete logo (including the
    // shirt icon) one reliable home destination instead of depending on the
    // relative URL that was written into each individual template.
    document.querySelectorAll("#navbar a.group").forEach((logo) => {
        logo.href = homeRoute;
        logo.setAttribute("aria-label", "Luxe Threads home");
    });

    document.querySelectorAll("#navbar a, #mobileMenu a").forEach((link) => {
        const label = (link.querySelector("h3")?.textContent || link.textContent)
            .replace(/\s+/g, " ")
            .trim()
            .toLowerCase();
        if (routes[label]) link.href = routes[label];
    });

    // Keep the mobile drawer in sync with the desktop navigation. Grouped
    // desktop links become accessible, tap-to-expand sections on small screens.
    const mobileLinks = mobileMenu?.querySelector(".space-y-2");
    if (mobileLinks) {
        const mobileNavigation = [
            {
                label: "Home",
                items: [
                    ["Men's Boutique", routes["men's boutique"]],
                    ["Women's Boutique", routes["women's boutique"]]
                ]
            },
            ["About", routes.about],
            ["Services", routes.services],
            ["Blog", routes.blog],
            ["Coming Soon", routes["coming soon"]],
            ["Contact", routes.contact]
        ];

        const linkClass = "block rounded-xl px-4 py-3 font-medium transition hover:bg-slate-100 dark:hover:bg-slate-800";
        mobileLinks.innerHTML = mobileNavigation.map((entry) => {
            if (Array.isArray(entry)) {
                return `<a href="${entry[1]}" class="${linkClass}">${entry[0]}</a>`;
            }

            const id = `mobile-${entry.label.toLowerCase().replace(/\s+/g, "-")}`;
            return `
                <section class="rounded-xl" data-mobile-dropdown>
                    <button type="button" class="flex w-full items-center justify-between rounded-xl px-4 py-3 font-medium transition hover:bg-slate-100 dark:hover:bg-slate-800" aria-expanded="false" aria-controls="${id}">
                        ${entry.label}
                        <i class="fa-solid fa-chevron-down text-xs transition-transform duration-200"></i>
                    </button>
                    <div id="${id}" class="hidden space-y-1 px-3 pb-2">
                        ${entry.items.map(([label, href]) => `<a href="${href}" class="${linkClass} pl-7 text-sm">${label}</a>`).join("")}
                    </div>
                </section>`;
        }).join("") + `
            <a href="${routes.login}" class="mt-6 flex items-center justify-center gap-2 rounded-full bg-black py-3 font-semibold text-white transition hover:bg-slate-800">
                <i class="fa-regular fa-user"></i>Login
            </a>`;

        mobileLinks.querySelectorAll("[data-mobile-dropdown] > button").forEach((button) => {
            button.addEventListener("click", () => {
                const panel = document.getElementById(button.getAttribute("aria-controls"));
                const open = button.getAttribute("aria-expanded") === "true";
                button.setAttribute("aria-expanded", String(!open));
                panel?.classList.toggle("hidden", open);
                button.querySelector("i")?.classList.toggle("rotate-180", !open);
            });
        });

        mobileLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => setMobileMenu(false));
        });
    }

    // Connect page CTAs to the closest matching page that currently exists in
    // the site. Form controls and menu/theme buttons keep their own behavior.
    const ctaRoutes = {
        "explore": routes["explore collection"],
        "explore collection": routes["explore collection"],
        "shop": routes["explore collection"],
        "discover services": routes.services,
        "view services": routes.services,
        "read more": routes["blog details"],
        "view all articles": routes.blog,
        "notify me": routes["notify me"],
        "contact us": routes.contact,
        "get in touch": routes.contact,
        "view lookbook": routes["view lookbook"],
        "join vip list": routes["coming soon"]
    };

    document.querySelectorAll('a[href="#"], button:not([id])').forEach((control) => {
        if (control.closest("form")) return;

        const label = control.textContent.replace(/\s+/g, " ").trim().toLowerCase();
        const cardTitle = control.closest(".group")?.querySelector("h3")?.textContent
            .replace(/\s+/g, " ")
            .trim();
        const contextualDestination = cardTitle && label === "explore"
            ? `${routePrefix}collection.html?style=${encodeURIComponent(cardTitle)}`
            : cardTitle && label === "shop"
                ? `${routePrefix}product.html?item=${encodeURIComponent(cardTitle)}`
                : null;
        const destination = control.querySelector(".fa-cart-shopping")
            ? routes.login
            : contextualDestination || ctaRoutes[label];

        if (!destination) return;

        if (control.tagName === "A") {
            control.href = destination;
        } else {
            control.type = "button";
            control.setAttribute("aria-label", label || "Open related page");
            control.addEventListener("click", () => window.location.assign(destination));
        }
    });

    // Blog category cards are filters in the design, so they should always
    // take visitors to the article index rather than leave a dead link.
    document.querySelectorAll('a[href="#"]').forEach((link) => {
        const label = link.textContent.replace(/\s+/g, " ").trim().toLowerCase();
        if (/^(accessories|lifestyle|men'?s|news|trends|women'?s)(\s+\d+\s+articles)?$/.test(label)) {
            link.href = routes.blog;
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
