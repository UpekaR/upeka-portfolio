
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <meta name="description"
        content="Explore Upeka Rathnayaka's software engineering projects, web applications, algorithms and programming experiments.">

    <title>Projects | Upeka Rathnayaka</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
        rel="stylesheet">

    <link rel="stylesheet" href="../css/style.css">
    <link rel="stylesheet" href="../css/projects.css">

    <script src="../js/script.js" defer></script>
    <script src="../js/projects.js" defer></script>
</head>

<body>

    <header class="header">
        <nav class="nav container">

            <a href="../index.html" class="logo">upeka<span>.</span></a>

            <ul class="nav-links" id="navLinks">
                <li><a href="about.html">About</a></li>
                <li><a href="experience.html">Experience</a></li>
                <li><a href="projects.html" aria-current="page">Projects</a></li>
                <li><a href="research.html">Research</a></li>
                <li><a href="learning.html">Learning</a></li>
                <li><a href="academic.html">Academic</a></li>
                <li><a href="blog.html">Journal</a></li>
            </ul>

            <div class="nav-actions">
                <button id="themeToggle" class="icon-btn"
                    aria-label="Switch colour theme">☾</button>

                <button id="menuBtn" class="icon-btn menu-btn"
                    aria-label="Toggle navigation"
                    aria-controls="navLinks"
                    aria-expanded="false">☰</button>
            </div>

        </nav>
    </header>

    <main class="projects-page">

        <!-- Hero -->

        <section class="projects-hero container">

            <div>
                <p class="eyebrow">
                    <span class="status-dot"></span>
                    Software Engineering Portfolio
                </p>

                <h1>Ideas into<br>reality<span>.</span></h1>

                <p class="projects-lead">
                    Think. Build. Break. Learn. Repeat.
                </p>

                <p class="projects-description">
                    A collection of applications, programming experiments,
                    algorithms and digital experiences built through
                    curiosity, independent learning and a love of
                    solving problems.
                </p>

                <div class="actions">
                    <a href="#collection" class="btn btn-primary">
                        Explore Projects ↗
                    </a>

                    <a href="https://github.com/UpekaR"
                        target="_blank" rel="noopener noreferrer"
                        class="btn btn-secondary">
                        GitHub Profile ↗
                    </a>
                </div>
            </div>

            <div class="code-window">

                <div class="code-toolbar">
                    <div class="window-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                    <span>developer.js</span>
                </div>

                <pre><code><span class="code-comment">// Always a work in progress.</span>

<span class="code-keyword">const</span> developer = {
    name: <span class="code-string">"Upeka"</span>,
    curiosity: <span class="code-value">Infinity</span>,
    mindset: <span class="code-string">"Keep building"</span>,
    interests: [
        <span class="code-string">"Software Engineering"</span>,
        <span class="code-string">"Cybersecurity"</span>,
        <span class="code-string">"Artificial Intelligence"</span>
    ]
};

<span class="code-keyword">while</span> (developer.curiosity) {
    learn();
    build();
    improve();
}</code></pre>

                <div class="code-status">
                    <span>● Ready to build</span>
                    <span>JavaScript</span>
                </div>

            </div>

        </section>

        <!-- Statistics -->

        <section class="project-stats container">

            <div>
                <strong>20</strong>
                <span>Odin Projects</span>
            </div>

            <div>
                <strong>334</strong>
                <span>Automated Test Cases Written</span>
            </div>

            <div>
                <strong>04</strong>
                <span>Curriculum Sections Explored</span>
            </div>

            <div>
                <strong>∞</strong>
                <span>Things Left to Learn</span>
            </div>

        </section>

        <!-- Featured Projects -->

        <section class="project-section container">

            <p class="eyebrow">01 / Selected Work</p>

            <h2>Built with purpose.</h2>

            <p class="project-section-description">
                Selected applications that represent different aspects
                of my software engineering journey.
            </p>

            <div class="featured-project-grid">

                <!-- FleetCommand -->

                <article class="featured-project">

                    <div class="project-preview fleet-preview">
                        <span class="preview-label">01 / GAME DEVELOPMENT</span>
                        <span class="preview-symbol">⌘</span>
                        <strong>FleetCommand.</strong>
                        <span>Strategy · Logic · Testing</span>
                    </div>

                    <div class="featured-content">

                        <p class="project-category">INTERACTIVE APPLICATION</p>

                        <h3>FleetCommand</h3>

                        <p>
                            A Battleship game featuring intelligent computer
                            opponents, multiple difficulty levels, drag-and-drop
                            ship placement and local multiplayer.
                        </p>

                        <div class="project-metrics">
                            <div>
                                <strong>128</strong>
                                <span>Test cases</span>
                            </div>
                            <div>
                                <strong>90.35%</strong>
                                <span>Statement coverage</span>
                            </div>
                        </div>

                        <div class="tags">
                            <span>JavaScript</span>
                            <span>Jest</span>
                            <span>Webpack</span>
                            <span>Web Audio</span>
                        </div>

                        <div class="project-links">
                            <a href="https://github.com/UpekaR/the-odin-project/tree/main/03-JavaScript/battleship"
                                target="_blank" rel="noopener noreferrer">
                                Source Code ↗
                            </a>
                        </div>

                    </div>

                </article>

                <!-- Atmos -->

                <article class="featured-project">

                    <div class="project-preview atmos-preview">
                        <span class="preview-label">02 / API INTEGRATION</span>
                        <span class="preview-symbol">☀</span>
                        <strong>Atmos.</strong>
                        <span>Weather · Data · Design</span>
                    </div>

                    <div class="featured-content">

                        <p class="project-category">WEB APPLICATION</p>

                        <h3>Atmos.</h3>

                        <p>
                            A weather application exploring asynchronous
                            JavaScript, external APIs, dynamic data
                            presentation and responsive interfaces.
                        </p>

                        <div class="tags">
                            <span>JavaScript</span>
                            <span>REST API</span>
                            <span>Async/Await</span>
                            <span>CSS</span>
                        </div>

                        <div class="project-links">
                            <a href="https://upekar.github.io/the-odin-project/03-JavaScript/weather-app/dist/"
                                target="_blank" rel="noopener noreferrer">
                                Live Demo ↗
                            </a>

                            <a href="https://github.com/UpekaR/the-odin-project/tree/main/03-JavaScript/weather-app"
                                target="_blank" rel="noopener noreferrer">
                                Source Code ↗
                            </a>
                        </div>

                    </div>

                </article>

                <!-- LifeOS -->

                <article class="featured-project">

                    <div class="project-preview life-preview">
                        <span class="preview-label">03 / INTERFACE DESIGN</span>
                        <span class="preview-symbol">▦</span>
                        <strong>LifeOS.</strong>
                        <span>Dashboard · Layout · Organisation</span>
                    </div>

                    <div class="featured-content">

                        <p class="project-category">DASHBOARD INTERFACE</p>

                        <h3>LifeOS</h3>

                        <p>
                            A dashboard interface built around structured
                            information, modern CSS layouts and an
                            organised user experience.
                        </p>

                        <div class="tags">
                            <span>HTML</span>
                            <span>CSS Grid</span>
                            <span>Flexbox</span>
                            <span>UI Design</span>
                        </div>

                        <div class="project-links">
                            <a href="https://github.com/UpekaR/the-odin-project/tree/main/02-intermediate-html-css/admin-dashboard"
                                target="_blank" rel="noopener noreferrer">
                                Source Code ↗
                            </a>
                        </div>

                    </div>

                </article>

                <!-- Midnight Focus -->

                <article class="featured-project">

                    <div class="project-preview focus-preview">
                        <span class="preview-label">04 / PRODUCTIVITY</span>
                        <span class="preview-symbol">☾</span>
                        <strong>Midnight Focus.</strong>
                        <span>Productivity · Organisation · Logic</span>
                    </div>

                    <div class="featured-content">

                        <p class="project-category">PRODUCTIVITY APPLICATION</p>

                        <h3>Midnight Focus</h3>

                        <p>
                            A task management application designed around
                            productivity, modular JavaScript and
                            organised application logic.
                        </p>

                        <div class="tags">
                            <span>JavaScript</span>
                            <span>Webpack</span>
                            <span>DOM</span>
                            <span>CSS</span>
                        </div>

                        <div class="project-links">
                            <a href="https://github.com/UpekaR/the-odin-project/tree/main/03-JavaScript/todo-list"
                                target="_blank" rel="noopener noreferrer">
                                Source Code ↗
                            </a>
                        </div>

                    </div>

                </article>

            </div>

        </section>

        <!-- Complete Project Collection -->

        <section id="collection" class="project-section container">

            <p class="eyebrow">02 / The Project Collection</p>

            <h2>One project at a time.</h2>

            <p class="project-section-description">
                My complete project collection from The Odin Project,
                covering web development, JavaScript, algorithms,
                data structures and software testing.
            </p>

            <div class="project-controls">

                <div class="project-filters" aria-label="Filter projects">

                    <button class="filter-btn active"
                        data-filter="all" aria-pressed="true">
                        All Projects
                    </button>

                    <button class="filter-btn"
                        data-filter="foundations" aria-pressed="false">
                        Foundations
                    </button>

                    <button class="filter-btn"
                        data-filter="frontend" aria-pressed="false">
                        HTML & CSS
                    </button>

                    <button class="filter-btn"
                        data-filter="javascript" aria-pressed="false">
                        JavaScript
                    </button>

                    <button class="filter-btn"
                        data-filter="algorithms" aria-pressed="false">
                        Algorithms
                    </button>

                    <button class="filter-btn"
                        data-filter="testing" aria-pressed="false">
                        Testing
                    </button>

                </div>

                <div class="project-search">
                    <label for="projectSearch" class="project-sr-only">
                        Search projects
                    </label>

                    <input type="search" id="projectSearch"
                        placeholder="Search projects...">
                </div>

            </div>

            <p id="projectCount" class="project-count" aria-live="polite">
                Showing 20 projects
            </p>

            <div id="projectGrid" class="project-grid"></div>

            <noscript>
                <p>
                    Enable JavaScript to browse the interactive collection,
                    or view all projects in my
                    <a href="https://github.com/UpekaR/the-odin-project">
                        GitHub repository.
                    </a>
                </p>
            </noscript>

            <div id="noProjects" class="no-projects" hidden>
                <h3>No matching projects.</h3>
                <p>Try a different search or category.</p>
            </div>

            <div class="actions">
                <a href="https://github.com/UpekaR/the-odin-project"
                    target="_blank" rel="noopener noreferrer"
                    class="btn btn-primary">
                    View Complete Repository ↗
                </a>
            </div>

        </section>

        <!-- Software Testing -->

        <section class="project-section container">

            <p class="eyebrow">03 / Engineering Practices</p>

            <h2>More than making it work.</h2>

            <p class="project-section-description">
                Exploring reliability, maintainability and structured
                problem solving through automated testing and
                fundamental computer science concepts.
            </p>

            <div class="testing-panel">

                <div class="testing-overview">

                    <p class="project-category">AUTOMATED SOFTWARE TESTING</p>

                    <strong class="testing-total">334</strong>

                    <h3>Test cases written.</h3>

                    <p>
                        Practising test-driven development, unit testing,
                        edge-case analysis and validation across
                        JavaScript projects.
                    </p>

                    <div class="tags">
                        <span>Jest</span>
                        <span>Unit Testing</span>
                        <span>TDD</span>
                        <span>Code Coverage</span>
                    </div>

                </div>

                <div class="testing-breakdown">

                    <h3>Testing by project</h3>

                    <div class="test-row">
                        <span>Recursion</span>
                        <strong>20</strong>
                    </div>

                    <div class="test-row">
                        <span>Linked Lists</span>
                        <strong>34</strong>
                    </div>

                    <div class="test-row">
                        <span>Hash Map</span>
                        <strong>48</strong>
                    </div>

                    <div class="test-row">
                        <span>Binary Search Trees</span>
                        <strong>40</strong>
                    </div>

                    <div class="test-row">
                        <span>Knight Travails</span>
                        <strong>28</strong>
                    </div>

                    <div class="test-row">
                        <span>Testing Practice</span>
                        <strong>36</strong>
                    </div>

                    <div class="test-row">
                        <span>Battleship</span>
                        <strong>128</strong>
                    </div>

                    <div class="test-row test-total">
                        <span>Total test cases</span>
                        <strong>334</strong>
                    </div>

                </div>

            </div>

            <div class="engineering-grid">

                <article class="engineering-card">
                    <span>01 / STRUCTURE</span>
                    <h3>Data Structures</h3>
                    <p>
                        Linked lists, hash maps, binary search trees
                        and structured data organisation.
                    </p>
                </article>

                <article class="engineering-card">
                    <span>02 / LOGIC</span>
                    <h3>Algorithms</h3>
                    <p>
                        Recursion, sorting, graph traversal
                        and algorithmic problem solving.
                    </p>
                </article>

                <article class="engineering-card">
                    <span>03 / QUALITY</span>
                    <h3>Software Reliability</h3>
                    <p>
                        Automated testing, edge cases, debugging
                        and code coverage analysis.
                    </p>
                </article>

            </div>

        </section>

        <!-- C++ -->

        <section class="project-section container">

            <p class="eyebrow">04 / Beyond Web Development</p>

            <h2>Exploring different paradigms.</h2>

            <article class="cpp-panel">

                <div class="cpp-content">

                    <p class="project-category">MICROSOFT · COURSERA</p>

                    <h3>C++ Programming</h3>

                    <p>
                        Developing foundational and object-oriented
                        programming skills through practical C++
                        laboratory exercises and independent study.
                    </p>

                    <div class="tags">
                        <span>C++</span>
                        <span>OOP</span>
                        <span>Pointers</span>
                        <span>Classes</span>
                        <span>Exception Handling</span>
                        <span>Testing</span>
                    </div>

                    <div class="actions">
                        <a href="https://github.com/UpekaR/microsoft-cpp-programming"
                            target="_blank" rel="noopener noreferrer"
                            class="btn btn-primary">
                            Explore C++ Repository ↗
                        </a>

                        <a href="learning.html" class="btn btn-secondary">
                            Learning Journey ↗
                        </a>
                    </div>

                </div>

                <div class="cpp-stat">
                    <span>C++</span>
                    <strong>24</strong>
                    <p>Practical laboratory exercises</p>
                </div>

            </article>

        </section>

        <!-- Technology Stack -->

        <section class="project-section container">

            <p class="eyebrow">05 / The Toolbox</p>

            <h2>Tools behind the work.</h2>

            <p class="project-section-description">
                Languages, technologies and development tools
                used throughout my learning and projects.
            </p>

            <div class="technology-grid">

                <article class="technology-card">
                    <span>LANGUAGES</span>
                    <h3>Programming</h3>
                    <div class="tags">
                        <span>JavaScript</span>
                        <span>Python</span>
                        <span>C++</span>
                        <span>HTML</span>
                        <span>CSS</span>
                    </div>
                </article>

                <article class="technology-card">
                    <span>DEVELOPMENT</span>
                    <h3>Web Technologies</h3>
                    <div class="tags">
                        <span>DOM</span>
                        <span>REST APIs</span>
                        <span>Webpack</span>
                        <span>WordPress</span>
                        <span>npm</span>
                    </div>
                </article>

                <article class="technology-card">
                    <span>WORKFLOW</span>
                    <h3>Engineering Tools</h3>
                    <div class="tags">
                        <span>Git</span>
                        <span>GitHub</span>
                        <span>VS Code</span>
                        <span>Jest</span>
                        <span>GitHub Pages</span>
                    </div>
                </article>

            </div>

        </section>

        <!-- Related Pages -->

        <section class="project-section container">

            <div class="project-next-panel">

                <div>
                    <p class="eyebrow">06 / Beyond Software Engineering</p>
                    <h2>Curiosity doesn't<br>stop here.</h2>
                    <p>
                        Discover my work in cybersecurity, artificial
                        intelligence, research and open source.
                    </p>
                </div>

                <div class="project-next-links">

                    <a href="cybersecurity.html">
                        <span>Cybersecurity & AI</span>
                        <span>↗</span>
                    </a>

                    <a href="research.html">
                        <span>Research & Bachelor's Thesis</span>
                        <span>↗</span>
                    </a>

                    <a href="opensource.html">
                        <span>Open-Source Contributions</span>
                        <span>↗</span>
                    </a>

                    <a href="presentations.html">
                        <span>Technical Presentations</span>
                        <span>↗</span>
                    </a>

                </div>

            </div>

        </section>

    </main>

    <footer class="footer">
        <div class="container footer-content">

            <div>
                <a href="../index.html" class="logo">upeka<span>.</span></a>
                <p>Built with curiosity, coffee and code.</p>
            </div>

            <p>© <span id="currentYear">2026</span> Upeka Rathnayaka.</p>

            <a href="#" class="text-link">Back to top ↑</a>

        </div>
    </footer>

</body>

</html>
