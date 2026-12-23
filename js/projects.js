// ========================================
// THE ODIN PROJECT COLLECTION
// Renders the project cards and powers the
// category filters, search and project counter.
// ========================================

(() => {
    const REPO = "https://github.com/UpekaR/the-odin-project/tree/main/";
    const PAGES = "https://upekar.github.io/the-odin-project/";

    // categories must match the data-filter values of the filter buttons
    const projects = [
        {
            title: "Recipes Website",
            section: "Foundations",
            categories: ["foundations", "frontend"],
            description: "A multi-page recipe website built with semantic HTML, links and images.",
            tags: ["HTML", "Semantic HTML"],
            path: "01-foundations/recipes/",
            live: "01-foundations/recipes/"
        },
        {
            title: "Landing Page — OpenPath",
            section: "Foundations",
            categories: ["foundations", "frontend"],
            description: "A responsive landing page laid out with CSS Flexbox.",
            tags: ["HTML", "CSS", "Flexbox"],
            path: "01-foundations/landing-page/",
            live: "01-foundations/landing-page/"
        },
        {
            title: "Rock Paper Scissors",
            section: "Foundations",
            categories: ["foundations", "javascript"],
            description: "A browser game against the computer, built around game logic and DOM events.",
            tags: ["JavaScript", "DOM", "Events"],
            path: "01-foundations/rock-paper-scissors/",
            live: "01-foundations/rock-paper-scissors/"
        },
        {
            title: "Etch-a-Sketch — PixelPad",
            section: "Foundations",
            categories: ["foundations", "javascript"],
            description: "A drawing pad with a dynamically generated grid and interactive sketching.",
            tags: ["JavaScript", "DOM", "Flexbox"],
            path: "01-foundations/etch-a-sketch/",
            live: "01-foundations/etch-a-sketch/"
        },
        {
            title: "Calculator — Upeka's Calc",
            section: "Foundations",
            categories: ["foundations", "javascript"],
            description: "An on-screen calculator handling arithmetic operations and user input.",
            tags: ["JavaScript", "DOM", "CSS"],
            path: "01-foundations/calculator/",
            live: "01-foundations/calculator/"
        },
        {
            title: "Sign-up Form — Ceylon Trails",
            section: "Intermediate HTML & CSS",
            categories: ["frontend"],
            description: "A styled sign-up form exploring form elements and validation states.",
            tags: ["HTML Forms", "CSS", "Validation"],
            path: "02-intermediate-html-css/sign-up-form/",
            live: "02-intermediate-html-css/sign-up-form/"
        },
        {
            title: "Admin Dashboard — LifeOS",
            section: "Intermediate HTML & CSS",
            categories: ["frontend"],
            description: "A dashboard interface built with modern CSS Grid and Flexbox layouts.",
            tags: ["HTML", "CSS Grid", "Flexbox"],
            path: "02-intermediate-html-css/admin-dashboard/",
            live: "02-intermediate-html-css/admin-dashboard/"
        },
        {
            title: "Library — Upeka's Reading Room",
            section: "JavaScript",
            categories: ["javascript"],
            description: "A book library app built with objects, constructors and DOM rendering.",
            tags: ["JavaScript", "OOP", "DOM"],
            path: "03-JavaScript/library/",
            live: "03-JavaScript/library/"
        },
        {
            title: "Tic Tac Toe — XOXO",
            section: "JavaScript",
            categories: ["javascript"],
            description: "A Tic Tac Toe game organised with factory functions and game-state management.",
            tags: ["JavaScript", "Factory Functions", "DOM"],
            path: "03-JavaScript/tic-tac-toe/",
            live: "03-JavaScript/tic-tac-toe/"
        },
        {
            title: "Restaurant Page — Ceylon & Spice",
            section: "JavaScript",
            categories: ["javascript"],
            description: "A tabbed restaurant website generated with JavaScript modules and Webpack.",
            tags: ["JavaScript", "Modules", "Webpack"],
            path: "03-JavaScript/restaurant-page/",
            live: "03-JavaScript/restaurant-page/dist/"
        },
        {
            title: "Todo List — Midnight Focus",
            section: "JavaScript",
            categories: ["javascript"],
            description: "A task manager with projects, modular application logic and local storage.",
            tags: ["JavaScript", "Webpack", "LocalStorage"],
            path: "03-JavaScript/todo-list/",
            live: "03-JavaScript/todo-list/dist/"
        },
        {
            title: "Weather App — Atmos.",
            section: "JavaScript",
            categories: ["javascript"],
            description: "A weather application using asynchronous JavaScript and an external weather API.",
            tags: ["JavaScript", "REST API", "Async/Await"],
            path: "03-JavaScript/weather-app/",
            live: "03-JavaScript/weather-app/dist/"
        },
        {
            title: "Recursion",
            section: "JavaScript",
            categories: ["javascript", "algorithms", "testing"],
            description: "Recursive solutions including Fibonacci and merge sort, verified with 20 test cases.",
            tags: ["JavaScript", "Recursion", "Jest"],
            path: "03-JavaScript/recursion/"
        },
        {
            title: "Linked Lists",
            section: "JavaScript",
            categories: ["javascript", "algorithms", "testing"],
            description: "A linked list implementation with node references and traversal, verified with 34 test cases.",
            tags: ["JavaScript", "Data Structures", "Jest"],
            path: "03-JavaScript/linked-lists/"
        },
        {
            title: "HashMap",
            section: "JavaScript",
            categories: ["javascript", "algorithms", "testing"],
            description: "A hash map with collision handling and dynamic resizing, verified with 48 test cases.",
            tags: ["JavaScript", "Hashing", "Jest"],
            path: "03-JavaScript/hash-map/"
        },
        {
            title: "Binary Search Trees — TreeLab.",
            section: "JavaScript",
            categories: ["javascript", "algorithms", "testing"],
            description: "A balanced binary search tree with traversal algorithms, verified with 40 test cases.",
            tags: ["JavaScript", "Trees", "Jest"],
            path: "03-JavaScript/binary-search-trees/",
            live: "03-JavaScript/binary-search-trees/"
        },
        {
            title: "Knights Travails — KnightQuest.",
            section: "JavaScript",
            categories: ["javascript", "algorithms", "testing"],
            description: "Shortest knight paths found with breadth-first search, verified with 28 test cases.",
            tags: ["JavaScript", "Graphs", "BFS"],
            path: "03-JavaScript/knight-travails/",
            live: "03-JavaScript/knight-travails/"
        },
        {
            title: "Testing Practice",
            section: "JavaScript",
            categories: ["javascript", "testing"],
            description: "Test-driven development exercises written with Jest, covering 36 test cases.",
            tags: ["JavaScript", "Jest", "TDD"],
            path: "03-JavaScript/testing-practice/"
        },
        {
            title: "Battleship — FleetCommand.",
            section: "JavaScript",
            categories: ["javascript", "testing"],
            description: "A Battleship game with computer opponents and drag-and-drop placement, verified with 128 test cases.",
            tags: ["JavaScript", "Jest", "Webpack"],
            path: "03-JavaScript/battleship/",
            live: "03-JavaScript/battleship/"
        },
        {
            title: "Homepage — Upeka's Portfolio",
            section: "Advanced HTML & CSS",
            categories: ["frontend"],
            description: "This responsive technical portfolio, with light and dark themes and searchable collections.",
            tags: ["HTML", "CSS", "Responsive Design"],
            path: "04-advanced-HTML-CSS/homepage/",
            liveUrl: "https://upekar.github.io/upeka-portfolio/"
        }
    ];

    const grid = document.getElementById("projectGrid");
    const count = document.getElementById("projectCount");
    const empty = document.getElementById("noProjects");
    const search = document.getElementById("projectSearch");
    const buttons = document.querySelectorAll(".filter-btn");

    if (!grid) return;

    let activeFilter = "all";

    function element(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function link(href, label) {
        const anchor = element("a", "", label);
        anchor.href = href;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        return anchor;
    }

    function createCard(project, index) {
        const card = element("article", "project-card");

        const top = element("div", "project-card-top");
        top.append(
            element("span", "project-card-index",
                `${String(index + 1).padStart(2, "0")} / ${project.section.toUpperCase()}`),
            element("span", "project-status", "Completed")
        );

        const tags = element("div", "tags");
        project.tags.forEach((tag) => tags.append(element("span", "", tag)));

        const links = element("div", "project-links");
        const liveUrl = project.liveUrl || (project.live && PAGES + project.live);
        if (liveUrl) links.append(link(liveUrl, "Live Demo ↗"));
        links.append(link(REPO + project.path, "Source Code ↗"));

        card.append(
            top,
            element("h3", "", project.title),
            element("p", "", project.description),
            tags,
            links
        );

        return card;
    }

    const cards = projects.map((project, index) => {
        const card = createCard(project, index);
        const searchText = [
            project.title,
            project.section,
            project.description,
            ...project.tags
        ].join(" ").toLowerCase();

        return { project, card, searchText };
    });

    grid.append(...cards.map((item) => item.card));

    function update() {
        const query = (search ? search.value : "").trim().toLowerCase();
        let visible = 0;

        cards.forEach(({ project, card, searchText }) => {
            const matchesFilter =
                activeFilter === "all" || project.categories.includes(activeFilter);
            const matchesSearch = !query || searchText.includes(query);
            const show = matchesFilter && matchesSearch;

            card.hidden = !show;
            if (show) visible += 1;
        });

        if (count) {
            count.textContent =
                `Showing ${visible} project${visible === 1 ? "" : "s"}`;
        }

        if (empty) empty.hidden = visible !== 0;
    }

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            activeFilter = button.dataset.filter || "all";

            buttons.forEach((other) => {
                const isActive = other === button;
                other.classList.toggle("active", isActive);
                other.setAttribute("aria-pressed", String(isActive));
            });

            update();
        });
    });

    if (search) search.addEventListener("input", update);

    update();
})();
