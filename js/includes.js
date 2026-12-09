
document.addEventListener("DOMContentLoaded", async function () {

    // Determine the website root from the location of this script.
    const scriptUrl = document.currentScript
        ? document.currentScript.src
        : new URL("js/includes.js", window.location.href).href;

    const siteRoot = new URL("../", scriptUrl);

    async function loadInclude(elementId, filePath) {
        const container = document.getElementById(elementId);

        if (!container) {
            console.error(`Include container #${elementId} was not found.`);
            return;
        }

        const fileUrl = new URL(filePath, siteRoot);

        try {
            const response = await fetch(fileUrl);

            if (!response.ok) {
                throw new Error(
                    `HTTP ${response.status}: ${response.statusText}`
                );
            }

            container.innerHTML = await response.text();
            console.log(`${filePath} loaded successfully.`);
        } catch (error) {
            console.error(`Could not load ${filePath}:`, error);
        }
    }

    await Promise.all([
        loadInclude("header", "includes/header.html"),
        loadInclude("footer", "includes/footer.html")
    ]);

    function updatePageTitle() {
        const headerContainer = document.getElementById("header");

        if (!headerContainer) return;

        const pageTitle = headerContainer.dataset.pageTitle || "Home";

        const pageHeader = document.getElementById("inner-page-header");
        
        // Hide the entire page header on the homepage
        if (pageTitle.toLowerCase() === "home") {
            if (pageHeader) {
                pageHeader.style.display = "none";
            }
            return;
        }

        // Show page header on all other pages
        if (pageHeader) {
            pageHeader.style.display = "";
        }

        const titleElement = document.getElementById("page-title");
        const breadcrumbElement = document.getElementById("breadcrumb-title");

        if (titleElement) {
            titleElement.textContent = pageTitle;
        }

        if (breadcrumbElement) {
            breadcrumbElement.textContent = pageTitle;
        }
    }

    await Promise.all([
    loadInclude("header", "includes/header.html"),
    loadInclude("footer", "includes/footer.html")
    ]);

    updatePageTitle();

    // Set the active navigation link.
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("#header .nav-link").forEach(link => {
        const linkPage = link.getAttribute("href")?.split("/").pop();

        if (linkPage === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

});
