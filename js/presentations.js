// Presentation library. Add PDF and YouTube URLs here when ready.
// IBM 05–12 recordings are temporary Google Drive links (YouTube daily upload limit).
// To switch one to YouTube, replace its "video" URL; search for "drive.google.com" to find them.
const presentations = [
  {
    "id": 1,
    "category": "ibm",
    "provider": "IBM",
    "title": "AI Fundamentals: Foundations for Understanding AI",
    "coverTitle": "AI Foundations",
    "description": "AI concepts and foundational principles.",
    "year": 2026,
    "pdf": "../assets/presentations/ibm/01-ai-foundations.pdf",
    "video": "https://youtu.be/9pxDHBRFCJw",
    "thumbnail": ""
  },
  {
    "id": 2,
    "category": "ibm",
    "provider": "IBM",
    "title": "AI Fundamentals: Language and Vision in AI",
    "coverTitle": "Language & Vision",
    "description": "Language processing and computer vision.",
    "year": 2026,
    "pdf": "../assets/presentations/ibm/02-language-and-vision.pdf",
    "video": "https://youtu.be/xmb7WSvk_RY",
    "thumbnail": ""
  },
  {
    "id": 3,
    "category": "ibm",
    "provider": "IBM",
    "title": "AI Literacy",
    "coverTitle": "AI Literacy",
    "description": "Understanding AI and its responsible use.",
    "year": 2026,
    "pdf": "../assets/presentations/ibm/03-ai-literacy.pdf",
    "video": "https://youtu.be/gaTc9T37pyQ",
    "thumbnail": ""
  },
  {
    "id": 4,
    "category": "ibm",
    "provider": "IBM",
    "title": "AI-Enabled Applications for Customer Service",
    "coverTitle": "AI in Customer Service",
    "description": "Applications of AI in customer support.",
    "year": 2026,
    "pdf": "../assets/presentations/ibm/04-ai-customer-service.pdf",
    "video": "https://youtu.be/fnL_TRWEZyA",
    "thumbnail": ""
  },
  {
    "id": 5,
    "category": "ibm",
    "provider": "IBM",
    "title": "Artificial Intelligence Fundamentals",
    "coverTitle": "AI Fundamentals",
    "description": "Core artificial intelligence concepts.",
    "year": 2026,
    "pdf": "../assets/presentations/ibm/05-ai-fundamentals.pdf",
    "video": "https://drive.google.com/file/d/19BmhAYuIaRqtP-IaxTwcfvVasg9q6T08/view?usp=sharing",
    "thumbnail": ""
  },
  {
    "id": 6,
    "category": "ibm",
    "provider": "IBM",
    "title": "Craft Precise Prompts for AI Models",
    "coverTitle": "Prompt Engineering",
    "description": "Writing effective prompts for AI models.",
    "year": 2026,
    "pdf": "../assets/presentations/ibm/06-prompt-engineering.pdf",
    "video": "https://drive.google.com/file/d/151dnuTyhVgsn4FtPMOrGFZjpLINs70AA/view?usp=sharing",
    "thumbnail": ""
  },
  {
    "id": 7,
    "category": "ibm",
    "provider": "IBM",
    "title": "Explore Emerging Tech",
    "coverTitle": "Emerging Technology",
    "description": "Exploring emerging technologies.",
    "year": 2026,
    "pdf": "../assets/presentations/ibm/07-emerging-tech.pdf",
    "video": "https://drive.google.com/file/d/1wjIkrIwMFAjlgb_XhJFSMcSYRzcR9GQg/view?usp=sharing",
    "thumbnail": ""
  },
  {
    "id": 8,
    "category": "ibm",
    "provider": "IBM",
    "title": "Generative AI Essentials: Using LLMs to Work with Data",
    "coverTitle": "Generative AI & Data",
    "description": "Working with data using language models.",
    "year": 2026,
    "pdf": "../assets/presentations/ibm/08-generative-ai-essentials.pdf",
    "video": "https://drive.google.com/file/d/1hBXvnGq7qoI9MePUElCG96h4K8BWoezO/view?usp=sharing",
    "thumbnail": ""
  },
  {
    "id": 9,
    "category": "ibm",
    "provider": "IBM",
    "title": "Getting Started with Generative AI",
    "coverTitle": "Generative AI",
    "description": "An introduction to generative AI.",
    "year": 2026,
    "pdf": "../assets/presentations/ibm/09-generative-ai.pdf",
    "video": "https://drive.google.com/file/d/1qRSXiSmH3DbqqvqZFZo1pZ5zhoSJFzyC/view?usp=sharing",
    "thumbnail": ""
  },
  {
    "id": 10,
    "category": "ibm",
    "provider": "IBM",
    "title": "Make Agentic AI Work for You",
    "coverTitle": "Agentic AI",
    "description": "Exploring AI agents and their applications.",
    "year": 2026,
    "pdf": "../assets/presentations/ibm/10-agentic-ai.pdf",
    "video": "https://drive.google.com/file/d/1JaqRy1lC-80k0gYUZ2eRAWHeSuPwh_U5/view?usp=sharing",
    "thumbnail": ""
  },
  {
    "id": 11,
    "category": "ibm",
    "provider": "IBM",
    "title": "Retrieval-Augmented Generation for Enhanced AI Outputs",
    "coverTitle": "Retrieval-Augmented Generation",
    "description": "Combining retrieval with language model generation.",
    "year": 2026,
    "pdf": "../assets/presentations/ibm/11-rag.pdf",
    "video": "https://drive.google.com/file/d/1MRVkAB6etZshCY09POtp2IEGLlS0YGA8/view?usp=sharing",
    "thumbnail": ""
  },
  {
    "id": 12,
    "category": "ibm",
    "provider": "IBM",
    "title": "Final Reflection",
    "coverTitle": "Final Reflection",
    "description": "Reflection on the IBM AI learning journey.",
    "year": 2026,
    "pdf": "../assets/presentations/ibm/12-final-reflection.pdf",
    "video": "https://drive.google.com/file/d/1OJ9-0jdsRbc6Kax_YC8EpCAbxHPfBYaI/view?usp=sharing",
    "thumbnail": ""
  },
  {
    "id": 13,
    "category": "meta",
    "provider": "Meta",
    "title": "Meta Web Development — Course Wrap-Up",
    "coverTitle": "Web Development",
    "description": "A review of web development coursework.",
    "year": 2026,
    "pdf": "../assets/presentations/meta/web-development.pdf",
    "video": "https://youtu.be/C4V2uTQCTFQ",
    "thumbnail": ""
  },
  {
    "id": 14,
    "category": "microsoft",
    "provider": "Microsoft",
    "title": "Microsoft C++ — Course Wrap-Up",
    "coverTitle": "C++ Programming",
    "description": "A review of C++ programming coursework and labs.",
    "year": 2026,
    "pdf": "../assets/presentations/microsoft/cpp-programming.pdf",
    "video": "https://youtu.be/kiTZsMOOib4",
    "thumbnail": ""
  },
  {
    "id": 15,
    "category": "odin",
    "provider": "The Odin Project",
    "title": "The Odin Project",
    "coverTitle": "Project-Based Learning",
    "description": "A reflection on project-based web development learning.",
    "year": 2026,
    "pdf": "../assets/presentations/odin/the-odin-project.pdf",
    "video": "https://youtu.be/hdopOYbY7yE",
    "thumbnail": ""
  },
  {
    "id": 16,
    "category": "academic",
    "provider": "University",
    "title": "Object-Oriented Programming Concepts",
    "coverTitle": "OOP Concepts",
    "description": "Classes, objects and core object-oriented programming principles.",
    "year": 2026,
    "pdf": "../assets/presentations/university/oop-concepts.pdf",
    "video": "https://youtu.be/XQDjWMMzMXQ",
    "thumbnail": ""
  },
  {
    "id": 17,
    "category": "academic",
    "provider": "University",
    "title": "MoveOut — Digital Identity Migration & Account Security",
    "coverTitle": "MoveOut",
    "description": "A preventive cybersecurity project that maps where an email address is used, scores account risk and plans a safe migration before access is lost.",
    "year": 2026,
    "pdf": "../assets/presentations/university/mini-project.pdf",
    "video": "https://youtu.be/fE5ywCMVFyI",
    "videoLabel": "Watch Presentation & Demo",
    "github": "https://github.com/UpekaR/moveout",
    "demo": "https://moveout-demo.onrender.com",
    "thumbnail": ""
  },
  {
    "id": 18,
    "category": "cybersecurity",
    "provider": "Google / Coursera",
    "title": "Google Cybersecurity — Course Wrap-Up",
    "coverTitle": "Cybersecurity",
    "description": "Previous-semester cybersecurity coursework.",
    "year": 2025,
    "pdf": "../assets/presentations/cybersecurity/google-cybersecurity.pdf",
    "video": "",
    "thumbnail": ""
  },
  {
    "id": 19,
    "category": "cybersecurity",
    "provider": "University",
    "title": "TrustTilt+ — Bridging Trust and Reliability in Web Security",
    "coverTitle": "TrustTilt+",
    "description": "Previous-semester browser security project.",
    "year": 2025,
    "pdf": "../assets/presentations/cybersecurity/trusttilt.pdf",
    "video": "",
    "thumbnail": ""
  },
  {
    "id": 20,
    "category": "future",
    "provider": "Future work",
    "title": "Future Presentation",
    "coverTitle": "What’s next?",
    "description": "Reserved for a future technical or academic presentation.",
    "year": 2026,
    "pdf": "",
    "video": "",
    "thumbnail": ""
  }
];

const grid = document.getElementById("presentationGrid");
const search = document.getElementById("presentationSearch");
const count = document.getElementById("presentationCount");
const empty = document.getElementById("presentationEmpty");
const filters = [...document.querySelectorAll(".presentation-filter")];
let activeFilter = "all";

function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}
function action(url, label, pending, icon) {
    if (!url) return element("span", "presentation-action unavailable", pending);
    const link = element("a", "presentation-action", label);
    if (icon) link.prepend(element("span", "presentation-action-icon", icon));
    link.setAttribute("aria-label", label.replace(" ↗", "") + " (opens in a new tab)");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
}
function card(p) {
    const article = element("article", "presentation-card");
    const cover = element("div", "presentation-cover cover-" + p.category);
    const top = element("div", "cover-top");
    top.append(element("span", "", p.provider.toUpperCase()), element("span", "", String(p.id).padStart(2, "0")));
    const bottom = element("div", "cover-bottom");
    bottom.append(element("span", "", "UPEKA RATHNAYAKA"), element("span", "", p.category === "future" ? "FUTURE" : p.year));
    cover.append(top, element("div", "cover-title", p.coverTitle), bottom);
    article.append(cover);
    if (p.thumbnail) {
        const image = element("img", "presentation-cover-image");
        image.alt = p.title + " cover";
        image.loading = "lazy";
        image.addEventListener("load", () => cover.replaceWith(image), {once:true});
        image.src = p.thumbnail;
    }
    const body = element("div", "presentation-card-body");
    const status = p.pdf && p.video ? "Slides & recording available" : p.pdf ? "Slides available" : p.category === "future" ? "Reserved" : "Coming soon";
    body.append(element("p", "presentation-card-label", p.provider + (p.category === "future" ? "" : " · " + p.year)), element("h3", "", p.title), element("p", "presentation-card-description", p.description), element("span", "presentation-status " + (p.pdf ? "available" : "pending"), status));
    const actions = element("div", "presentation-card-actions");
    actions.append(action(p.pdf, "View PDF ↗", "Slides coming soon"), action(p.video, (p.videoLabel || "Watch Presentation") + " ↗", p.year === 2025 ? "Recording not added" : "Recording coming soon", "▶"));
    if (p.github) actions.append(action(p.github, "GitHub ↗"));
    if (p.demo) actions.append(action(p.demo, "Live Demo ↗"));
    body.append(actions);
    article.append(body);
    return article;
}
function render() {
    const query = search.value.trim().toLowerCase();
    const results = presentations.filter(p => (activeFilter === "all" || p.category === activeFilter) && [p.title,p.provider,p.description,p.category,p.coverTitle,p.year].join(" ").toLowerCase().includes(query));
    grid.replaceChildren(...results.map(card));
    count.textContent = `${results.length} of ${presentations.length} presentation slots`;
    empty.hidden = results.length !== 0;
}
function selectFilter(category) {
    activeFilter = category;
    filters.forEach(button => {
        const selected = button.dataset.filter === category;
        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
    });
    render();
}
filters.forEach(button => button.addEventListener("click", () => selectFilter(button.dataset.filter)));
search.addEventListener("input", render);
document.querySelectorAll("[data-collection]").forEach(link => {
    const category = link.dataset.collection;
    link.querySelector(".collection-count").textContent = String(presentations.filter(p => p.category === category).length).padStart(2,"0");
    link.addEventListener("click", () => { search.value = ""; selectFilter(category); });
});
document.getElementById("resetPresentationFilters").addEventListener("click", () => { search.value = ""; selectFilter("all"); });
document.getElementById("slotCount").textContent = presentations.length;
document.getElementById("readyCount").textContent = presentations.filter(p => p.pdf).length;
render();
