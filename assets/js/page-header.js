/* Shared desktop header for the linked utility pages. */
(function () {
    const pageRoot = "../";

    if (!document.querySelector('link[href*="font-awesome"]')) {
        const icons = document.createElement("link");
        icons.rel = "stylesheet";
        icons.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css";
        document.head.appendChild(icons);
    }

    const navLink = (href, label) => `
        <a href="${href}" class="font-medium text-slate-700 transition hover:text-black dark:text-gray-200">${label}</a>`;
    const dropdown = (label, items) => `
        <li class="relative group">
            <button type="button" class="flex items-center gap-2 font-medium text-slate-700 transition hover:text-black dark:text-gray-200">
                ${label}<i class="fa-solid fa-chevron-down text-xs transition group-hover:rotate-180"></i>
            </button>
            <div class="absolute left-0 top-full mt-1 hidden w-64 rounded-2xl bg-white p-4 shadow-2xl z-[99999] group-hover:block dark:bg-slate-900">
                ${items.map(([href, text]) => `<a href="${href}" class="block rounded-lg px-4 py-3 hover:bg-gray-100 dark:hover:bg-slate-800">${text}</a>`).join("")}
            </div>
        </li>`;

    const header = `
        <header id="navbar" class="fixed top-0 left-0 z-[99999] w-full bg-white transition-all duration-500 dark:bg-slate-900">
            <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
                <a href="${pageRoot}index.html" class="group flex items-center gap-3" aria-label="Luxe Threads home">
                    <div class="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white shadow-lg transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                        <i class="fa-solid fa-shirt text-lg"></i>
                    </div>
                    <div>
                        <h2 class="font-serif text-xl font-bold tracking-wide text-slate-900 md:text-2xl dark:text-white">Luxe Threads</h2>
                        <p class="hidden text-xs uppercase tracking-[4px] text-gray-500 md:block">Fashion Boutique</p>
                    </div>
                </a>
                <nav class="hidden lg:flex">
                    <ul class="flex items-center gap-10">
                        ${dropdown("Home", [[`${pageRoot}index.html`, "Men's Boutique"], ["home-2.html", "Women's Boutique"]])}
                        <li>${navLink("about.html", "About")}</li>
                        ${dropdown("Services", [["services.html", "Services"], ["service-details.html", "Service Details"]])}
                        ${dropdown("Blog", [["blog.html", "Blog"], ["blog-details.html", "Blog Details"]])}
                        <li>${navLink("coming-soon.html", "Coming Soon")}</li>
                        <li>${navLink("contact.html", "Contact")}</li>
                    </ul>
                </nav>
                <div class="hidden items-center gap-4 lg:flex">
                    <button type="button" data-direction-toggle class="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-black hover:bg-black hover:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-white">
                        <span data-direction-text>LTR</span><span class="h-4 w-px bg-slate-300"></span><span>RTL</span>
                    </button>
                    <button type="button" data-theme-toggle aria-label="Toggle theme" class="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-black hover:bg-black hover:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-white">
                        <i class="fa-solid fa-circle-half-stroke text-lg"></i>
                    </button>
                    <a href="login.html" class="flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-slate-800">
                        <i class="fa-regular fa-user"></i>Login
                    </a>
                </div>
            </div>
        </header>`;

    const mountHeader = () => {
        document.body.insertAdjacentHTML("afterbegin", header);
        document.body.classList.add("pt-24");
        const setDirectionText = () => {
            document.querySelectorAll("[data-direction-text]").forEach((text) => {
                text.textContent = document.documentElement.dir.toUpperCase();
            });
        };

        document.documentElement.classList.toggle("dark", localStorage.getItem("theme") === "dark");
        document.documentElement.dir = localStorage.getItem("direction") || "ltr";
        setDirectionText();

        document.querySelector("[data-theme-toggle]").addEventListener("click", () => {
            document.documentElement.classList.toggle("dark");
            localStorage.setItem("theme", document.documentElement.classList.contains("dark") ? "dark" : "light");
        });
        document.querySelector("[data-direction-toggle]").addEventListener("click", () => {
            document.documentElement.dir = document.documentElement.dir === "rtl" ? "ltr" : "rtl";
            localStorage.setItem("direction", document.documentElement.dir);
            setDirectionText();
        });
    };

    if (document.body) {
        mountHeader();
    } else {
        document.addEventListener("DOMContentLoaded", mountHeader, { once: true });
    }
}());
