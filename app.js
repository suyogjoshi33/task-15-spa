let loadTimeout;

const navigateTo = url => {
    // Optional: Prevent navigation if already on the target URL
    if (location.href === url) return;
    history.pushState(null, null, url);
    router();
};

const router = () => {
    const routes = [
        { path: "/", view: "<h1>Home</h1><p>Welcome to the Home page.</p>" },
        { path: "/about", view: "<h1>About</h1><p>This is the about page.</p>" },
        { path: "/contact", view: "<h1>Contact</h1><p>Contact us at example@email.com</p>" }
    ];

    // Test each route for potential match
    const potentialMatches = routes.map(route => {
        return {
            route: route,
            isMatch: location.pathname === route.path
        };
    });

    let match = potentialMatches.find(potentialMatch => potentialMatch.isMatch);

    // Default to home if no match found (404 handling)
    if (!match) {
        match = {
            route: routes[0],
            isMatch: true
        };
    }

    const contentDiv = document.querySelector("#content");
    
    // Loading simulation
    contentDiv.innerHTML = "Loading...";

    if (loadTimeout) clearTimeout(loadTimeout);

    loadTimeout = setTimeout(() => {
        contentDiv.innerHTML = match.route.view;
    }, 500); // 500ms delay

    // Update active navigation link
    document.querySelectorAll("nav a").forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === location.pathname) {
            link.classList.add("active");
        }
    });
};

// Handle back/forward browser buttons
window.addEventListener("popstate", router);

document.addEventListener("DOMContentLoaded", () => {
    document.body.addEventListener("click", e => {
        const link = e.target.closest("[data-link]");
        if (link) {
            e.preventDefault();
            navigateTo(link.href);
        }
    });

    router();
});