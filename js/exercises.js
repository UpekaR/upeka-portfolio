// ========================================
// CODING EXERCISE LIBRARY
// ========================================

(() => {

    const exercises = [

        {
            id: "HTML-01",
            category: "html",
            title: "Multimedia Example",
            cover: "<video>",
            description:
                "HTML multimedia integration using images and media content.",
            tags: ["HTML", "Multimedia", "Images"],
            type: "Live demonstration",
            url: "multimedia.html",
            external: false
        },

        {
            id: "HTML-02",
            category: "html",
            title: "Lists Demonstration",
            cover: "<ul> <ol>",
            description:
                "Examples of unordered lists, ordered lists and definition lists in HTML.",
            tags: ["HTML", "Lists", "Semantic Markup"],
            type: "Live demonstration",
            url: "lists.html",
            external: false
        },

        {
            id: "HTML-03",
            category: "html",
            title: "Tables Demonstration",
            cover: "<table>",
            description:
                "HTML table examples for organising and displaying structured information.",
            tags: ["HTML", "Tables", "Data"],
            type: "Live demonstration",
            url: "tables.html",
            external: false
        },

        {
            id: "HTML-04",
            category: "html",
            title: "Forms Demonstration",
            cover: "<form>",
            description:
                "HTML form examples including text fields, passwords, radio buttons, checkboxes and dropdown menus.",
            tags: ["HTML", "Forms", "Input"],
            type: "Live demonstration",
            url: "form.html",
            external: false
        },

        {
            id: "HTML-05",
            category: "html",
            title: "Frames Example",
            cover: "<iframe>",
            description:
                "Demonstration of iframe and frame-related HTML concepts.",
            tags: ["HTML", "Frames", "Embedding"],
            type: "Live demonstration",
            url: "frames.html",
            external: false
        },

        {
            id: "HTML-06",
            category: "html",
            title: "MCQ Demonstration",
            cover: "A | B | C",
            description:
                "Multiple-choice questions related to HTML and web technologies.",
            tags: ["HTML", "MCQ", "Coursework"],
            type: "Coursework demonstration",
            url: "mcq.html",
            external: false
        },

        {
            id: "JS-01",
            category: "javascript",
            title: "JavaScript Demonstration",
            cover: "function()",
            description:
                "Practical demonstrations of basic JavaScript concepts using real-life examples, screenshots and interactive outputs.",
            tags: ["JavaScript", "Loops", "Control Flow"],
            type: "Live demonstration",
            url: "js.html",
            external: false
        }

    ];


    // ========================================
    // CATEGORY LABELS
    // ========================================

    const categoryLabels = {

        html: "HTML & CSS",
        javascript: "JavaScript"

    };

    const availableCategories = [
        "all",
        "html",
        "javascript"
    ];


    // ========================================
    // DOM ELEMENTS
    // ========================================

    const grid = document.getElementById("exerciseGrid");

    const search = document.getElementById("exerciseSearch");

    const count = document.getElementById("exerciseCount");

    const empty = document.getElementById("exerciseEmpty");

    const reset = document.getElementById("resetExercises");

    const filters = document.querySelectorAll(".ex-filter");

    const categoryLinks =
        document.querySelectorAll("[data-ex-category]");

    let activeCategory = "all";

    if (!grid) {
        return;
    }


    // ========================================
    // REMOVE UNUSED FILTERS
    // ========================================

    filters.forEach(button => {

        if (!availableCategories.includes(button.dataset.filter)) {

            button.remove();

        }

    });

    if (search) {

        search.placeholder = "Search HTML, loops, forms...";

    }


    // ========================================
    // HTML ESCAPING
    // ========================================

    function escapeHTML(value) {

        return String(value)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#39;");

    }


    // ========================================
    // VALIDATE RESOURCE URL
    // ========================================

    function validURL(value) {

        if (!value) {
            return "";
        }

        try {

            const url = new URL(value, document.baseURI);

            if (
                url.protocol === "https:" ||
                url.protocol === "http:" ||
                (
                    url.protocol === "file:" &&
                    window.location.protocol === "file:"
                )
            ) {
                return url.href;
            }

        } catch {
            return "";
        }

        return "";

    }


    // ========================================
    // CREATE ACTION LINK
    // ========================================

    function createAction(exercise) {

        const url = validURL(exercise.url);

        if (!url) {

            return `
                <span class="ex-action pending">
                    Archive pending
                </span>
            `;

        }

        const label = exercise.external
            ? "View source code ↗"
            : "Open demonstration →";

        const attributes = exercise.external
            ? 'target="_blank" rel="noopener noreferrer"'
            : "";

        return `
            <a class="ex-action"
                href="${escapeHTML(url)}"
                ${attributes}>

                ${label}

            </a>
        `;

    }


    // ========================================
    // CREATE EXERCISE CARD
    // ========================================

    function createCard(exercise) {

        const tags = exercise.tags
            .map(tag => `<span>${escapeHTML(tag)}</span>`)
            .join("");

        const available = Boolean(validURL(exercise.url));

        return `
            <article class="ex-card">

                <div class="ex-card-cover
                    ex-cover-${exercise.category}">

                    <div class="ex-cover-top">

                        <span>
                            ${escapeHTML(
                                categoryLabels[exercise.category]
                            )}
                        </span>

                        <span>
                            ${escapeHTML(exercise.id)}
                        </span>

                    </div>

                    <div class="ex-cover-code">

                        ${escapeHTML(exercise.cover)}

                    </div>

                    <div class="ex-cover-bottom">

                        PRACTICAL PROGRAMMING

                    </div>

                </div>


                <div class="ex-card-body">

                    <p class="ex-label">

                        ${escapeHTML(
                            categoryLabels[exercise.category]
                        )}

                    </p>

                    <h3>

                        ${escapeHTML(exercise.title)}

                    </h3>

                    <p class="ex-description">

                        ${escapeHTML(exercise.description)}

                    </p>

                    <span class="ex-type
                        ${available ? "available" : ""}">

                        ${escapeHTML(exercise.type)}

                    </span>

                    <div class="tags">

                        ${tags}

                    </div>

                    <div class="ex-card-actions">

                        ${createAction(exercise)}

                    </div>

                </div>

            </article>
        `;

    }


    // ========================================
    // FILTER AND RENDER
    // ========================================

    function renderExercises() {

        const keyword = search
            ? search.value.toLowerCase().trim()
            : "";

        const filtered = exercises.filter(exercise => {

            const matchesCategory =
                activeCategory === "all" ||
                exercise.category === activeCategory;

            const searchableText = [
                exercise.title,
                exercise.description,
                categoryLabels[exercise.category],
                exercise.cover,
                ...exercise.tags
            ]
                .join(" ")
                .toLowerCase();

            const matchesSearch =
                searchableText.includes(keyword);

            return matchesCategory && matchesSearch;

        });

        grid.innerHTML = filtered
            .map(createCard)
            .join("");

        if (count) {

            count.textContent =
                `${filtered.length} of ${exercises.length} archive entries`;

        }

        if (empty) {

            empty.hidden = filtered.length !== 0;

        }

    }


    // ========================================
    // CHANGE CATEGORY
    // ========================================

    function setCategory(category) {

        activeCategory = availableCategories.includes(category)
            ? category
            : "all";

        filters.forEach(button => {

            const isActive =
                button.dataset.filter === activeCategory;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

        renderExercises();

    }


    // ========================================
    // FILTER BUTTONS
    // ========================================

    filters.forEach(button => {

        button.addEventListener("click", () => {

            setCategory(button.dataset.filter);

        });

    });


    // ========================================
    // SEARCH
    // ========================================

    search?.addEventListener("input", renderExercises);


    // ========================================
    // CATEGORY CARDS
    // ========================================

    categoryLinks.forEach(link => {

        const category = link.dataset.exCategory;

        // Connect existing collections to their repositories

        if (category === "cpp" || category === "oop") {

            link.href =
                "https://github.com/UpekaR/microsoft-cpp-programming";

            link.target = "_blank";

            link.rel = "noopener noreferrer";

            link.textContent = "Explore collection ↗";

            return;

        }

        if (category === "dsa") {

            link.href =
                "https://github.com/UpekaR/the-odin-project";

            link.target = "_blank";

            link.rel = "noopener noreferrer";

            link.textContent = "Explore collection ↗";

            return;

        }

        // Python exercises will be added later

        if (category === "python") {

            const pending = document.createElement("span");

            pending.className = "text-link";

            pending.textContent = "Exercises coming later";

            link.replaceWith(pending);

            return;

        }

        // Filter available coursework demonstrations

        link.addEventListener("click", () => {

            if (search) {
                search.value = "";
            }

            setCategory(category);

        });

    });


    // ========================================
    // RESET FILTERS
    // ========================================

    reset?.addEventListener("click", () => {

        if (search) {
            search.value = "";
        }

        setCategory("all");

        search?.focus();

    });


    // ========================================
    // INITIAL RENDER
    // ========================================

    setCategory("all");

})();