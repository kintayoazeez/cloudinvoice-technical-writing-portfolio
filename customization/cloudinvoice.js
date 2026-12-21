
/* CloudInvoice Help Center
   Reusable documentation layout */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const isTopic = document.body.id === "invoice-rejection" ||
                    document.body.id === "invoice-correction";

    const root = isTopic ? "../" : "./";
    const currentPage = isTopic ? document.body.id : "overview";
    const pageTitle = document.title;

    const topics = [
        {
            id: "invoice-rejection",
            title: "Invoice rejection",
            href: "topics/invoice-rejection.html",
            description: "Understand how approvers reject invoices and return them for correction."
        },
        {
            id: "invoice-correction",
            title: "Invoice correction",
            href: "topics/invoice-correction.html",
            description: "Review rejection reasons, correct invoices and resubmit them for approval."
        }
    ];

    function navLink(id, title, href) {
        const active = currentPage === id
            ? ' aria-current="page"'
            : "";

        return `<a href="${root}${href}"${active}>${title}</a>`;
    }

    /* Preserve original DITA-generated content. */

    const originalContent = document.querySelector("main");
    const originalNodes = Array.from(document.body.childNodes);

    /* Header */

    const header = document.createElement("header");
    header.className = "site-header";

    header.innerHTML = `
        <div class="header-inner">
            <a class="site-brand" href="${root}index.html">
                CloudInvoice
            </a>

            <a class="site-label" href="${root}index.html">
                Help Center
            </a>
        </div>
    `;

    /* Expandable sidebar navigation */

    const sidebar = document.createElement("nav");
    sidebar.className = "site-sidebar";
    sidebar.setAttribute("aria-label", "Documentation navigation");

    sidebar.innerHTML = `
        <details class="nav-group" open>
            <summary class="nav-heading">
                Getting started
            </summary>

            ${navLink("overview", "Overview", "index.html")}
        </details>

        <details class="nav-group" open>
            <summary class="nav-heading">
                Invoice management
            </summary>

            ${topics.map(topic =>
                navLink(topic.id, topic.title, topic.href)
            ).join("")}
        </details>
    `;

    /* Main layout */

    const layout = document.createElement("div");
    layout.className = "site-layout";

    const main = originalContent || document.createElement("main");
    main.classList.add("site-main");
    main.id = "main-content";
    main.setAttribute("tabindex", "-1");

    const content = document.createElement("div");
    content.className = "content-inner";

    /* Breadcrumbs */

    const breadcrumb = document.createElement("nav");
    breadcrumb.className = "breadcrumb";
    breadcrumb.setAttribute("aria-label", "Breadcrumb");

    if (isTopic) {
        const home = document.createElement("a");
        home.href = root + "index.html";
        home.textContent = "Documentation";

        const current = document.createElement("span");
        current.textContent = pageTitle;
        current.setAttribute("aria-current", "page");

        breadcrumb.append(home, " / ", current);
    } else {
        breadcrumb.textContent = "Documentation / Overview";
    }

    content.appendChild(breadcrumb);

    /* Topic pages */

    if (isTopic && originalContent) {
        while (main.firstChild) {
            content.appendChild(main.firstChild);
        }
    } else {

        /* Homepage */

        const heading = document.createElement("h1");
        heading.textContent = "CloudInvoice Help";

        const intro = document.createElement("p");
        intro.className = "page-intro";
        intro.textContent =
            "Find guidance on invoice rejection, correction and resubmission for approval.";

        const sectionHeading = document.createElement("h2");
        sectionHeading.textContent = "Explore documentation";

        const cards = document.createElement("div");
        cards.className = "topic-grid";

        topics.forEach(function (topic) {
            const card = document.createElement("a");
            card.className = "topic-card";
            card.href = root + topic.href;

            card.innerHTML = `
                <span class="topic-icon" aria-hidden="true">
                    <svg width="24" height="24"
                         viewBox="0 0 24 24"
                         fill="none"
                         stroke="currentColor"
                         stroke-width="1.7"
                         stroke-linecap="round"
                         stroke-linejoin="round">
                        <path d="M6 3h8l4 4v14H6z"/>
                        <path d="M14 3v5h4"/>
                        <path d="M9 12h6M9 16h6"/>
                    </svg>
                </span>

                <h3>${topic.title}</h3>

                <p>${topic.description}</p>

                <span class="card-link">
                    Read documentation &rarr;
                </span>
            `;

            cards.appendChild(card);
        });

        content.append(
            heading,
            intro,
            sectionHeading,
            cards
        );
    }

    /* Footer */

    const footer = document.createElement("footer");
    footer.className = "site-footer";

    footer.innerHTML = `
        <p>
            CloudInvoice &middot;
            Independent documentation project
        </p>

        <a href="https://github.com/kintayoazeez/cloudinvoice-technical-writing-portfolio">
            View source on GitHub
        </a>

        <a href="${root}index.html">
            Help Center
        </a>
    `;

    content.appendChild(footer);
    main.appendChild(content);

    /* Keyboard accessibility */

    const skipLink = document.createElement("a");
    skipLink.className = "skip-link";
    skipLink.href = "#main-content";
    skipLink.textContent = "Skip to main content";

    skipLink.addEventListener("click", function () {
        main.focus();
    });

    /* Assemble enhanced page */

    layout.append(sidebar, main);

    originalNodes.forEach(function (node) {
        if (node.parentNode === document.body) {
            node.remove();
        }
    });

    document.body.append(skipLink, header, layout);
});
