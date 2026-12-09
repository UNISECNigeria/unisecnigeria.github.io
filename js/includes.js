
document.addEventListener("DOMContentLoaded", async function () {

    async function loadInclude(elementId, filePath) {
        const element = document.getElementById(elementId);

        if (!element) {
            console.warn(`Element #${elementId} was not found.`);
            return;
        }

        try {
            const response = await fetch(filePath);

            if (!response.ok) {
                throw new Error(`Failed to load ${filePath}: ${response.status}`);
            }

            element.innerHTML = await response.text();

        } catch (error) {
            console.error(error);
        }
    }

    await Promise.all([
        loadInclude("header", "/includes/header.html"),
        loadInclude("footer", "/includes/footer.html")
    ]);

    // Highlight the current navigation link
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("#header .navbar-nav .nav-link").forEach(link => {
        const linkPage = link.getAttribute("href")?.split("/").pop();

        link.classList.toggle("active", linkPage === currentPage);
    });

    // Initialize WOW animations after loading the includes
    if (typeof WOW !== "undefined") {
        new WOW().init();
    }

    // Remove spinner after the page and includes have loaded
    const spinner = document.getElementById("spinner");

    if (spinner) {
        spinner.classList.remove("show");
    }

});
