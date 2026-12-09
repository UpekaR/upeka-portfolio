
const wordpress = "https://upekarathnayaka.tech";

const apiURL = `${wordpress}/wp-json/wp/v2/posts`;

const fallbackPosts = [
    {
        title: "Reflection: Halfway Check-In",
        date: "2026-10-21",
        categories: ["WordPress"],
        excerpt: "Reflecting on my progress, challenges and lessons learned during the WordPress Credits Program.",
        link: `${wordpress}/2026/10/21/wordpress-credits-program-halfway-reflection/`,
        image: ""
    },
    {
        title: "Building My Portfolio",
        date: "2026-09-07",
        categories: ["Personal Journey"],
        excerpt: "Documenting my experience of building a personal portfolio.",
        link: `${wordpress}/2026/09/07/building-my-portfolio/`,
        image: ""
    },
    {
        title: "My First WordPress Contribution",
        date: "2026-09-07",
        categories: ["WordPress"],
        excerpt: "Taking my first steps into the WordPress open-source community.",
        link: `${wordpress}/2026/09/07/my-first-wordpress-contribution/`,
        image: ""
    },
    {
        title: "Choosing My Team and Project",
        date: "2026-09-07",
        categories: ["WordPress"],
        excerpt: "Exploring contribution opportunities and choosing my direction within WordPress.",
        link: `${wordpress}/2026/09/07/choosing-my-team-and-project/`,
        image: ""
    }
];

const grid = document.getElementById("articleGrid");
const search = document.getElementById("articleSearch");
const filters = document.getElementById("articleFilters");
const status = document.getElementById("journalStatus");
const empty = document.getElementById("journalEmpty");
const featured = document.getElementById("featuredArticle");
const featuredSection = document.getElementById("featuredSection");
const connection = document.getElementById("connectionStatus");
const refresh = document.getElementById("refreshArticles");
const postCount = document.getElementById("postCount");

let posts = [];
let selectedCategory = "all";
let usingFallback = false;

// Convert WordPress HTML into readable plain text.

function cleanText(html = "") {
    const doc = new DOMParser().parseFromString(html, "text/html");

    doc.querySelectorAll("script, style, noscript").forEach(element => {
        element.remove();
    });

    return (doc.body.textContent || "")
        .replace(/\s+/g, " ")
        .trim();
}

function shorten(text, limit = 170) {
    if (text.length <= limit) return text;

    const shortened = text.slice(0, limit);
    const lastSpace = shortened.lastIndexOf(" ");

    return shortened.slice(0, lastSpace > 0 ? lastSpace : limit) + "...";
}

function safeURL(value) {
    try {
        const url = new URL(value);

        return ["https:", "http:"].includes(url.protocol)
            ? url.href
            : "";
    } catch {
        return "";
    }
}

function formatDate(value) {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    return new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(date);
}

// Convert WordPress API data into our article structure.

function preparePost(post) {
    const embedded = post._embedded || {};

    const categories = (embedded["wp:term"] || [])
        .flat()
        .filter(term => term.taxonomy === "category")
        .map(term => cleanText(term.name));

    const image = embedded["wp:featuredmedia"]?.[0];

    return {
        title: cleanText(post.title?.rendered) || "Untitled article",
        date: post.date,
        excerpt: shorten(
            cleanText(post.excerpt?.rendered) ||
            cleanText(post.content?.rendered) ||
            "Read the full article on my WordPress website."
        ),
        categories: categories.length ? categories : ["Journal"],
        link: safeURL(post.link),
        image: safeURL(
            image?.media_details?.sizes?.large?.source_url ||
            image?.source_url
        ),
        imageAlt: image?.alt_text || ""
    };
}

// Create elements safely without inserting raw WordPress HTML.

function element(tag, className, text) {
    const node = document.createElement(tag);

    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;

    return node;
}

function createCard(post, isFeatured = false) {
    const card = element(
        "article",
        isFeatured ? "featured-post" : "post-card"
    );

    const cover = element("div", "post-cover");
    const coverLabel = element("div", "post-cover-label");

    coverLabel.append(
        element("span", "", "W"),
        element("small", "", "UPEKA'S JOURNAL")
    );

    cover.append(coverLabel);

    if (post.image) {
        const image = document.createElement("img");

        image.alt = post.imageAlt || "";
        image.loading = isFeatured ? "eager" : "lazy";

        image.addEventListener("error", () => image.remove(), {
            once: true
        });

        image.src = post.image;
        cover.append(image);
    }

    const body = element("div", "post-body");
    const meta = element("div", "post-meta");

    meta.append(
        element("span", "post-category", post.categories[0]),
        element("span", "", formatDate(post.date))
    );

    const title = element("h3", "", post.title);
    const excerpt = element("p", "post-excerpt", post.excerpt);

    const link = element("a", "text-link", "Read full article ↗");

    link.href = safeURL(post.link) || wordpress;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    body.append(meta, title, excerpt, link);
    card.append(cover, body);

    return card;
}

// Generate categories from the available articles.

function renderFilters() {
    const categories = [...new Set(
        posts.flatMap(post => post.categories)
    )].sort();

    filters.replaceChildren();

    ["all", ...categories].forEach(category => {
        const button = element(
            "button",
            "journal-filter",
            category === "all" ? "All articles" : category
        );

        button.type = "button";
        button.dataset.category = category;

        const active = selectedCategory === category;

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));

        button.addEventListener("click", () => {
            selectedCategory = category;
            renderFilters();
            renderArticles();
        });

        filters.append(button);
    });
}

// Search and display articles.

function renderArticles() {
    const query = search.value.toLowerCase().trim();

    const filtered = posts.filter(post => {
        const matchesCategory =
            selectedCategory === "all" ||
            post.categories.includes(selectedCategory);

        const searchableText = [
            post.title,
            post.excerpt,
            ...post.categories
        ].join(" ").toLowerCase();

        return matchesCategory && searchableText.includes(query);
    });

    grid.replaceChildren();

    filtered.forEach(post => {
        grid.append(createCard(post));
    });

    empty.hidden = filtered.length !== 0;

    const message = `Showing ${filtered.length} of ${posts.length} articles`;

    status.textContent = usingFallback
        ? `${message} · Saved article links`
        : `${message} · Retrieved from WordPress`;
}

function renderFeatured() {
    featured.replaceChildren();

    featuredSection.hidden = posts.length === 0;

    if (posts.length) {
        featured.append(createCard(posts[0], true));
    }
}

// Retrieve published articles from WordPress.

async function fetchPage(page) {
    const params = new URLSearchParams({
        per_page: "100",
        page: String(page),
        orderby: "date",
        order: "desc",
        status: "publish",
        _embed: "wp:featuredmedia,wp:term"
    });

    const response = await fetch(`${apiURL}?${params}`, {
        signal: AbortSignal.timeout(15000)
    });

    if (!response.ok) {
        throw new Error(`WordPress returned ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
        throw new Error("Unexpected WordPress response");
    }

    return {
        data,
        totalPages: Number(
            response.headers.get("X-WP-TotalPages")
        ) || 1
    };
}

async function loadArticles() {
    refresh.disabled = true;
    connection.textContent = "Connecting...";
    connection.classList.remove("connected");
    status.textContent = "Loading articles from WordPress...";

    try {
        const firstPage = await fetchPage(1);
        const allPosts = [...firstPage.data];

        for (let page = 2; page <= firstPage.totalPages; page++) {
            const nextPage = await fetchPage(page);
            allPosts.push(...nextPage.data);
        }

        posts = allPosts.map(preparePost);
        usingFallback = false;

        connection.textContent = "WordPress connected";
        connection.classList.add("connected");

    } catch (error) {
        console.warn("WordPress API unavailable:", error);

        posts = fallbackPosts;
        usingFallback = true;
        connection.textContent = "Showing saved articles";
    }

    posts.sort((a, b) => new Date(b.date) - new Date(a.date));

    selectedCategory = "all";
    postCount.textContent = String(posts.length).padStart(2, "0");

    renderFilters();
    renderFeatured();
    renderArticles();

    refresh.disabled = false;
}

// Event listeners

search.addEventListener("input", renderArticles);
refresh.addEventListener("click", loadArticles);

document.getElementById("resetArticles").addEventListener("click", () => {
    search.value = "";
    selectedCategory = "all";

    renderFilters();
    renderArticles();
});

loadArticles();
