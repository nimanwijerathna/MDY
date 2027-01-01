(function () {
    const sidebarTitle = Array.from(document.querySelectorAll("aside span"))
        .find((element) => element.textContent.trim() === "MDY - DASHBOARD");
    const sidebar = sidebarTitle ? sidebarTitle.closest("aside") : null;

    if (sidebar && sidebarTitle) {
        sidebar.classList.add("mdy-sidebar");
        const themeStyles = document.createElement("style");
        themeStyles.textContent = [
            ".mdy-sidebar { transition: background-color .2s, color .2s; }",
            "html:not(.dark) .mdy-sidebar { background-color: #fff !important; color: #1f2937 !important; border-color: #e5e7eb !important; }",
            "html:not(.dark) .mdy-sidebar > div:first-child, html:not(.dark) .mdy-sidebar > div:last-child { background-color: #fff !important; color: #1f2937 !important; border-color: #e5e7eb !important; }",
            "html:not(.dark) .mdy-sidebar nav a:not(.bg-primary), html:not(.dark) .mdy-sidebar nav button:not(.bg-primary) { color: #4b5563 !important; }",
            "html:not(.dark) .mdy-sidebar nav a.bg-gray-800, html:not(.dark) .mdy-sidebar nav button.bg-gray-800 { background-color: #f3f4f6 !important; color: #111827 !important; }",
            "html:not(.dark) .mdy-sidebar nav a:not(.bg-primary):hover, html:not(.dark) .mdy-sidebar nav button:not(.bg-primary):hover { background-color: #f3f4f6 !important; color: #111827 !important; }",
            "html:not(.dark) .mdy-sidebar > div:last-child .bg-gray-600 { background-color: #e5e7eb !important; color: #374151 !important; }",
            "html.mdy-sidebar-collapsed .mdy-sidebar { display: none !important; }"
        ].join("\n");
        document.head.append(themeStyles);

        sidebarTitle.classList.add("cursor-pointer");
        sidebarTitle.setAttribute("role", "button");
        sidebarTitle.setAttribute("tabindex", "0");
        sidebarTitle.setAttribute("aria-label", "Collapse dashboard sidebar");
        sidebarTitle.title = "Hide sidebar";

        const main = document.querySelector("main");
        const mainHeader = main ? main.querySelector("header") : null;
        let restoreButton = null;

        const collapseSidebar = () => {
            if (window.innerWidth < 768) return;
            document.documentElement.classList.add("mdy-sidebar-collapsed");
            sidebarTitle.setAttribute("aria-expanded", "false");
            sidebarTitle.setAttribute("aria-label", "Dashboard sidebar collapsed");

            if (mainHeader && !restoreButton) {
                restoreButton = document.createElement("button");
                restoreButton.type = "button";
                restoreButton.className = "inline-flex h-9 w-9 items-center justify-center rounded-full text-white hover:bg-white/20";
                restoreButton.setAttribute("aria-label", "Restore dashboard sidebar");
                restoreButton.innerHTML = '<span class="material-icons-round">menu</span>';
                restoreButton.addEventListener("click", () => {
                    document.documentElement.classList.remove("mdy-sidebar-collapsed");
                    restoreButton.remove();
                    restoreButton = null;
                    sidebarTitle.setAttribute("aria-expanded", "true");
                    sidebarTitle.setAttribute("aria-label", "Collapse dashboard sidebar");
                });
                const headerContent = mainHeader.querySelector("div");
                if (headerContent) {
                    headerContent.prepend(restoreButton);
                } else {
                    document.body.prepend(restoreButton);
                }
            }
        };

        sidebarTitle.addEventListener("click", collapseSidebar);
        sidebarTitle.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                collapseSidebar();
            }
        });
        sidebarTitle.setAttribute("aria-expanded", "true");
    }

    const header = document.querySelector("main header");
    const headerContent = header ? header.querySelector("div") : null;
    const headerTitle = header ? header.querySelector("h1") : null;
    const themeButton = header ? header.querySelector("button[onclick*=\"toggle('dark')\"]") : null;
    if (headerContent && headerTitle && themeButton) {
        headerContent.classList.add("gap-3");
        headerTitle.classList.remove("w-full", "md:w-auto", "mx-auto", "md:mx-0", "text-center");
        headerTitle.classList.add("min-w-0", "flex-1", "text-left");
        themeButton.classList.remove("absolute", "right-4");
        themeButton.classList.add("shrink-0");
    }

    const root = document.documentElement;
    let savedTheme = null;
    try {
        savedTheme = window.localStorage.getItem("mdy-theme");
    } catch (error) {
        console.error("Unable to read the saved MDY theme preference.", error);
    }
    if (savedTheme === "dark") {
        root.classList.add("dark");
    } else if (savedTheme === "light") {
        root.classList.remove("dark");
    }

    document.addEventListener("click", (event) => {
        const themeButton = event.target.closest("button[onclick*=\"toggle('dark')\"]");
        if (themeButton) {
            window.setTimeout(() => {
                try {
                    window.localStorage.setItem("mdy-theme", root.classList.contains("dark") ? "dark" : "light");
                } catch (error) {
                    console.error("Unable to save the MDY theme preference.", error);
                }
            }, 0);
        }
    });

    document.querySelectorAll("table").forEach((table) => {
        const headers = Array.from(table.querySelectorAll("thead th"));
        const nameIndex = headers.findIndex((header) => header.textContent.trim() === "Name");
        if (nameIndex < 0) return;

        table.querySelectorAll("tbody tr").forEach((row) => {
            const nameCell = row.cells[nameIndex];
            if (!nameCell || nameCell.dataset.nameFormatted === "true") return;

            const name = nameCell.textContent.replace(/\s+/g, " ").trim();
            if (!name) return;

            let surname = "";
            let givenName = "";

            if (name.includes(",")) {
                const parts = name.split(",");
                surname = parts.shift().trim();
                givenName = parts.join(",").trim();
            } else {
                const words = name.split(" ");
                if (words.length > 1) {
                    surname = words[words.length - 1];
                    givenName = words.slice(0, -1).join(" ");
                }
            }

            if (!surname || !givenName) return;

            nameCell.dataset.nameFormatted = "true";
            nameCell.classList.remove("whitespace-nowrap");
            nameCell.classList.add("whitespace-normal");

            const nameBlock = document.createElement("div");
            nameBlock.className = "flex max-w-40 flex-col leading-tight";
            const surnameLine = document.createElement("span");
            surnameLine.className = "font-bold";
            surnameLine.textContent = surname;
            const givenNameLine = document.createElement("span");
            givenNameLine.className = "font-medium";
            givenNameLine.textContent = givenName;
            nameBlock.append(surnameLine, givenNameLine);
            nameCell.replaceChildren(nameBlock);
        });
    });
})();
