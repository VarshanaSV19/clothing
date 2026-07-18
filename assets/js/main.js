/*=========================================================
        LUXE THREADS - MAIN JAVASCRIPT
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==================================
            STICKY NAVBAR
    ==================================*/

    const navbar = document.getElementById("navbar");

    function updateNavbar() {

        if (!navbar) return;

        const isDark = document.documentElement.classList.contains("dark");

        if (window.scrollY > 80) {

            navbar.classList.add(
                "backdrop-blur-xl",
                "shadow-xl",
                "border-b"
            );

            if (isDark) {

                navbar.classList.remove(
                    "bg-white/90",
                    "border-slate-200"
                );

                navbar.classList.add(
                    "bg-slate-950/90",
                    "border-slate-800"
                );

            } else {

                navbar.classList.remove(
                    "bg-slate-950/90",
                    "border-slate-800"
                );

                navbar.classList.add(
                    "bg-white/90",
                    "border-slate-200"
                );

            }

        } else {

            navbar.classList.remove(
                "bg-white/90",
                "bg-slate-950/90",
                "backdrop-blur-xl",
                "shadow-xl",
                "border-b",
                "border-slate-200",
                "border-slate-800"
            );

        }

    }

    window.addEventListener("scroll", updateNavbar);


    /*==================================
            MOBILE MENU
    ==================================*/

    const menuBtn = document.getElementById("menuBtn");
    const closeMenu = document.getElementById("closeMenu");
    const mobileMenu = document.getElementById("mobileMenu");

    if (menuBtn && mobileMenu) {

        menuBtn.addEventListener("click", () => {

            mobileMenu.style.right = "0";
            document.body.style.overflow = "hidden";

        });

    }

    if (closeMenu && mobileMenu) {

        closeMenu.addEventListener("click", () => {

            mobileMenu.style.right = "-100%";
            document.body.style.overflow = "auto";

        });

    }


    /*==================================
            PAGE LOAD ANIMATION
    ==================================*/

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = "opacity 0.6s ease";
        document.body.style.opacity = "1";

    }, 100);


    /*==================================
            THEME TOGGLE
    ==================================*/

    const themeToggle = document.getElementById("themeToggle");
    const mobileThemeToggle = document.getElementById("mobileThemeToggle");

    function toggleTheme() {

        document.documentElement.classList.toggle("dark");

        const theme = document.documentElement.classList.contains("dark")
            ? "dark"
            : "light";

        localStorage.setItem("theme", theme);

        updateNavbar();

    }

    // Load saved theme
    if (localStorage.getItem("theme") === "dark") {

        document.documentElement.classList.add("dark");

    } else {

        document.documentElement.classList.remove("dark");

    }

    if (themeToggle) {

        themeToggle.addEventListener("click", toggleTheme);

    }

    if (mobileThemeToggle) {

        mobileThemeToggle.addEventListener("click", toggleTheme);

    }


    /*==================================
            RTL / LTR
    ==================================*/

    const rtlToggle = document.getElementById("rtlToggle");
    const mobileRtlToggle = document.getElementById("mobileRtlToggle");

    function updateDirectionText() {

        const dir = document.documentElement.dir;

        const desktopText = document.getElementById("directionText");
        const mobileText = document.getElementById("mobileDirectionText");

        if (desktopText) desktopText.textContent = dir.toUpperCase();
        if (mobileText) mobileText.textContent = dir.toUpperCase();

    }

    function toggleDirection() {

        document.documentElement.dir =
            document.documentElement.dir === "rtl" ? "ltr" : "rtl";

        localStorage.setItem(
            "direction",
            document.documentElement.dir
        );

        updateDirectionText();

    }

    document.documentElement.dir =
        localStorage.getItem("direction") || "ltr";

    updateDirectionText();

    if (rtlToggle) {

        rtlToggle.addEventListener("click", toggleDirection);

    }

    if (mobileRtlToggle) {

        mobileRtlToggle.addEventListener("click", toggleDirection);

    }


    /*==================================
            INITIALIZE
    ==================================*/

    updateNavbar();

});