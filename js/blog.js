
const wordpress = "https://upekarathnayaka.tech";

const apiURL = `${wordpress}/wp-json/wp/v2/posts`;

const fallbackPosts = [
    {
        title: "Reflection: Halfway Check-In",
        date: "2026-10-21",
        categories: ["WordPress Journey"],
        excerpt: "When I first started my WordPress contribution journey, I had very little experience working within an open-source community. I knew WordPress as a platform for building websites, but understanding how…",
        link: `${wordpress}/2026/10/21/wordpress-credits-program-halfway-reflection/`,
        image: ""
    },
    {
        title: "Reflection: Building My Personal Website",
        date: "2026-09-07",
        categories: ["WordPress Journey"],
        excerpt: "When I started my WordPress journey, one of the first things I wanted to do was create a space of my own where I could present who I am, what…",
        link: `${wordpress}/2026/09/07/building-my-portfolio/`,
        image: ""
    },
    {
        title: "Reflection: Choosing My Team and Project",
        date: "2026-09-07",
        categories: ["WordPress Journey"],
        excerpt: "When I first joined the WordPress Credits Program as a final-year computer science undergraduate, contributing to open source was quite new to me. I had used WordPress before, but being…",
        link: `${wordpress}/2026/09/07/choosing-my-team-and-project/`,
        image: ""
    },
    {
        title: "Reflection: My First Contribution",
        date: "2026-09-07",
        categories: ["WordPress Journey"],
        excerpt: "After spending time exploring the different ways I could contribute to WordPress, I wanted to move from learning about contribution to actually making one. My first contribution came through the WordPress Photo Directory.",
        link: `${wordpress}/2026/09/07/my-first-wordpress-contribution/`,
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

// Tidy spacing that WordPress page builders leave around links and punctuation.

function tidy(text = "") {
    return text
        .replace(/\[(?:&hellip;|…|\.\.\.)\]/g, "")
        .replace(/\s+/g, " ")
        .replace(/\s+([.,;:!?])/g, "$1")
        .trim();
}

const wordCount = text => text.split(/\s+/).filter(Boolean).length;

const comparable = text => text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const DATE_PATTERN = new RegExp(
    "^\\W*(\\d{1,2}(st|nd|rd|th)?\\s+)?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*" +
    "(\\s+\\d{1,2}(st|nd|rd|th)?)?,?\\s+\\d{4}\\W*$|^\\W*\\d{1,4}[/.-]\\d{1,2}[/.-]\\d{1,4}\\W*$",
    "i"
);

// Recognise headings, bylines, dates and other non-prose lines.

function isMetadata(text, context) {
    const value = comparable(text);

    if (!value) return true;
    if (/^[^\p{L}\p{N}"'“‘(]/u.test(text)) return true; // ✎ author, ◷ date, ★ etc.
    if (DATE_PATTERN.test(text)) return true;
    if (context.ignore.some(item => item && (value === item || item.includes(value)))) return true;
    if (/^(by|posted|written|published|updated)\b/i.test(text) && wordCount(text) <= 8) return true;
    if (text === text.toUpperCase() && /\p{L}/u.test(text) && wordCount(text) <= 8) return true; // kickers
    if (wordCount(text) < 4) return true;

    return false;
}

// Keep whole sentences where possible, aiming for 25–35 words.

function toExcerpt(text, min = 25, max = 35, target = 30) {
    const sentences = text.match(/[^.!?]+[.!?]+["'”’)]*|[^.!?]+$/g) || [text];
    const picked = [];
    let count = 0;

    for (const sentence of sentences) {
        const words = wordCount(sentence);

        if (count + words <= max) {
            picked.push(sentence.trim());
            count += words;
            if (count >= min) return picked.join(" ");
            continue;
        }

        const needed = Math.max(target - count, 0);
        if (needed > 0) {
            picked.push(sentence.trim().split(/\s+/).slice(0, needed).join(" "));
        }

        return picked.join(" ").replace(/[\s,;:–—-]+$/, "") + "…";
    }

    return picked.join(" ");
}

// Build a clean excerpt from the article body, skipping the
// decorative header that Elementor places before the real content.

function buildExcerpt(post, title, author) {
    const context = {
        ignore: [comparable(title), comparable(author)]
    };

    // Titles are often prefixed ("Reflection: …"); ignore the bare name too.
    if (title.includes(":")) {
        context.ignore.push(comparable(title.split(":").slice(1).join(":")));
    }

    const doc = new DOMParser().parseFromString(post.content?.rendered || "", "text/html");

    doc.querySelectorAll("script, style, noscript, figure, figcaption, nav, form, h1, h2, h3, h4, h5, h6").forEach(node => {
        node.remove();
    });

    const paragraphs = [];

    doc.querySelectorAll("p, li").forEach(node => {
        if (node.querySelector("p, li")) return;

        const text = tidy(node.textContent);

        if (!isMetadata(text, context)) paragraphs.push(text);
    });

    let text = paragraphs.join(" ");

    // Fall back to WordPress's own excerpt, stripped of the repeated header.
    if (wordCount(text) < 12) {
        text = tidy(cleanText(post.excerpt?.rendered));

        const lastMeta = text.match(/^.*?◷\s*\d{1,2}\s+\p{L}+\s+\d{4}\s*/u);
        if (lastMeta) text = text.slice(lastMeta[0].length);
    }

    return text
        ? toExcerpt(text)
        : "Read the full article on my WordPress website.";
}

// Use real WordPress categories, but replace the default
// "Uncategorized" with the article's own section label.

const GENERIC_CATEGORIES = ["uncategorized", "uncategorised", "general", "blog"];

const BRAND_CASE = {
    wordpress: "WordPress",
    github: "GitHub",
    ai: "AI",
    ui: "UI",
    ux: "UX"
};

function titleCase(text) {
    return text
        .toLowerCase()
        .split(/\s+/)
        .map(word => BRAND_CASE[word] || word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

function findKicker(post) {
    const doc = new DOMParser().parseFromString(post.content?.rendered || "", "text/html");
    const first = doc.querySelector("h1, h2, h3, h4, h5, h6, p");
    const text = (first?.textContent || "").replace(/\s+/g, " ").trim();

    // e.g. "WORDPRESS JOURNEY . REFLECTION" → "WordPress Journey"
    if (!text || text !== text.toUpperCase() || wordCount(text) > 8) return "";

    return titleCase(text.split(/\s*[.·•|:]\s+|\s+[/–—-]\s+/)[0]);
}

function resolveCategories(post, terms) {
    const meaningful = terms.filter(name => !GENERIC_CATEGORIES.includes(name.toLowerCase()));

    if (meaningful.length) return meaningful;

    const kicker = findKicker(post);
    if (kicker) return [kicker];

    const text = `${post.title?.rendered || ""} ${post.content?.rendered || ""}`;
    return /wordpress/i.test(text) ? ["WordPress Journey"] : ["Journal"];
}

// Prefer an appropriately sized featured image rather than the full upload.

function featuredImage(post) {
    const media = post._embedded?.["wp:featuredmedia"]?.[0];
    const sizes = media?.media_details?.sizes || {};

    const url =
        sizes.medium_large?.source_url ||
        sizes.large?.source_url ||
        sizes["post-thumbnail"]?.source_url ||
        media?.source_url ||
        post.jetpack_featured_media_url;

    return {
        image: safeURL(url),
        imageAlt: cleanText(media?.alt_text || "")
    };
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

    const title = cleanText(post.title?.rendered) || "Untitled article";
    const author = cleanText(embedded.author?.[0]?.name || "");

    return {
        title,
        date: post.date,
        excerpt: buildExcerpt(post, title, author),
        categories: resolveCategories(post, categories),
        link: safeURL(post.link),
        ...featuredImage(post)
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
        image.decoding = "async";
        image.width = 1200;
        image.height = 675;

        // Keep the journal cover if the image cannot be loaded.
        image.addEventListener("error", () => {
            image.remove();
            cover.classList.remove("has-image");
        }, { once: true });

        image.src = post.image;
        cover.classList.add("has-image");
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
        _embed: "wp:featuredmedia,wp:term,author"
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
