# Upeka Rathnayaka | Technical Portfolio

> Curious by nature. A builder by choice.

## Live Portfolio

🌐 **[Explore my Technical Portfolio](https://upekar.github.io/upeka-portfolio/)**

A responsive technical portfolio documenting my journey through software engineering, cybersecurity, artificial intelligence, academic research and open-source development.

Built from scratch using HTML, CSS and JavaScript, with a dynamic WordPress REST API integration.

**[Live Portfolio](https://upekar.github.io/upeka-portfolio/)** · **[WordPress](https://upekarathnayaka.tech/)** · **[LinkedIn](https://www.linkedin.com/in/upeka-rathnayaka/)**

---

## Overview

| Area                                | Scope |
| ----------------------------------- | ----: |
| Main portfolio pages                |    12 |
| Odin Project projects               |    20 |
| Automated test cases written        |   334 |
| Coding exercises                    |  200+ |
| Interactive exercise demonstrations |     7 |
| Microsoft C++ labs                  |    24 |
| IBM AI courses in learning plan     |    11 |
| Countries of academic experience    |     3 |

## Technologies

| Technology         | Application                                   |
| ------------------ | --------------------------------------------- |
| HTML5              | Semantic structure and accessibility          |
| CSS3               | Responsive layouts and visual design          |
| JavaScript (ES6+)  | Dynamic content and interactive functionality |
| WordPress REST API | Live article integration                      |
| JSON               | API data processing                           |
| Git                | Version control                               |
| GitHub Pages       | Static website hosting                        |

## Portfolio Architecture

```mermaid
flowchart TD
    A[Technical Portfolio] --> B[Professional Profile]
    A --> C[Technical Work]
    A --> D[Academic Archive]
    A --> E[Journal]

    B --> F[About]
    B --> G[Experience]
    B --> H[Contact]

    C --> I[Software Engineering]
    C --> J[Cybersecurity and AI]
    C --> K[Research and Thesis]
    C --> L[Open Source]

    D --> M[Learning and Certifications]
    D --> N[University Coursework]
    D --> O[Coding Exercises]
    D --> P[Presentations and Recordings]

    E --> Q[WordPress REST API]
```

## Explore the Portfolio

| Page                                             | Description                                     |
| ------------------------------------------------ | ----------------------------------------------- |
| [Homepage](index.html)                           | Portfolio overview and featured work            |
| [About](pages/about.html)                        | Personal background, interests and languages    |
| [Experience](pages/experience.html)              | Professional and international experience       |
| [Software Engineering](pages/projects.html)      | Applications, programming and software projects |
| [Cybersecurity & AI](pages/cybersecurity.html)   | Security projects and intelligent systems       |
| [Research & Thesis](pages/research.html)         | Academic research and scientific conferences    |
| [Open Source](pages/opensource.html)             | WordPress and community contributions           |
| [Learning & Certifications](pages/learning.html) | Courses and professional development            |
| [Academic Archive](pages/academic.html)          | University coursework and practical evidence    |
| [Coding Exercises](exercises/exercises.html)     | Interactive programming demonstrations          |
| [Presentations](pages/presentations.html)        | Technical presentations and recordings          |
| [Journal](pages/blog.html)                       | Dynamic WordPress article collection            |
| [Contact](pages/contact.html)                    | Professional connections                        |

## Key Features

- Responsive desktop, tablet and mobile layouts
- Light and dark themes with persistent preferences
- Responsive navigation and dropdown menus
- Searchable and filterable project collections
- Interactive programming demonstrations
- Automatically graded web technologies quiz
- Dynamic WordPress article integration
- API error handling and fallback content
- Reusable components and shared styling
- Reduced-motion support
- Keyboard-accessible interactive elements

## WordPress Integration

The Journal retrieves published articles directly from my personal WordPress website using its public REST API.

```mermaid
flowchart LR
    A[WordPress] --> B[REST API]
    B --> C[JSON Response]
    C --> D[JavaScript Processing]
    D --> E[Journal Interface]
    B -. API unavailable .-> F[Fallback Articles]
    F --> E
```

The integration supports:

- Automatic retrieval of published articles
- Featured images and publication dates
- Dynamic category filters
- Article search
- API pagination
- Plain-text processing of WordPress HTML
- Fallback article links
- Links to original publications

**API endpoint**

```text
https://upekarathnayaka.tech/wp-json/wp/v2/posts
```

No additional backend or database is required for the portfolio.

## Project Structure

```text
upeka-portfolio/
│
├── index.html
├── README.md
│
├── pages/
│   ├── about.html
│   ├── experience.html
│   ├── projects.html
│   ├── cybersecurity.html
│   ├── research.html
│   ├── opensource.html
│   ├── learning.html
│   ├── academic.html
│   ├── presentations.html
│   ├── blog.html
│   └── contact.html
│
├── css/
│   ├── style.css
│   └── Page-specific stylesheets
│
├── js/
│   ├── script.js
│   └── Page-specific scripts
│
├── exercises/
│   ├── exercises.html
│   ├── multimedia.html
│   ├── lists.html
│   ├── tables.html
│   ├── form.html
│   ├── frames.html
│   ├── mcq.html
│   ├── solution.html
│   └── js.html
│
└── assets/
    ├── certificates/
    ├── documents/
    ├── icons/
    ├── images/
    ├── presentations/
    └── screenshots/
```

## Interactive Coding Exercises

| Exercise   | Concepts                                       |
| ---------- | ---------------------------------------------- |
| Multimedia | Images and multimedia elements                 |
| Lists      | Ordered, unordered and definition lists        |
| Tables     | Structured data presentation                   |
| Forms      | Inputs, validation and form controls           |
| Frames     | Embedded HTML documents                        |
| MCQ        | Interactive quiz and automatic grading         |
| JavaScript | Conditional statements, loops and control flow |

## Related Repositories

| Repository                                                                             | Focus                                             |
| -------------------------------------------------------------------------------------- | ------------------------------------------------- |
| [The Odin Project](https://github.com/UpekaR/the-odin-project)                         | Full-stack JavaScript development                 |
| [Microsoft C++ Programming](https://github.com/UpekaR/microsoft-cpp-programming)       | C++ programming and practical labs                |
| [Hybrid Log Anomaly Detection](https://github.com/UpekaR/hybrid-log-anomaly-detection) | SIEM, machine learning and cybersecurity research |

## Running Locally

Clone the repository:

```bash
git clone https://github.com/UpekaR/upeka-portfolio.git
cd upeka-portfolio
```

Open the project using Visual Studio Code and launch `index.html` with Live Server.

Alternatively, start a local HTTP server:

```bash
python -m http.server 8000
```

Visit:

```text
http://localhost:8000
```

An internet connection is required to retrieve live WordPress articles and externally hosted resources.

## Academic Context

This portfolio also serves as a technical and academic archive supporting my Bachelor's degree in Information Systems at Riga Nordic University, Latvia.

It brings together practical programming, independent learning, professional development, research and open-source contributions.

## Development Status

The portfolio is an evolving collection of my work.

The main website structure has been implemented. Additional certificates, academic evidence, technical presentations, recordings and project documentation will be incorporated as they become available.

## Connect

- **GitHub:** [@UpekaR](https://github.com/UpekaR)
- **LinkedIn:** [Upeka Rathnayaka](https://www.linkedin.com/in/upeka-rathnayaka/)
- **WordPress:** [upekarathnayaka.tech](https://upekarathnayaka.tech/)
- **Email:** [upekarathnayaka0@icloud.com](mailto:upekarathnayaka0@icloud.com)

---

Built with curiosity, coffee and code.

© 2026 Upeka Rathnayaka.
