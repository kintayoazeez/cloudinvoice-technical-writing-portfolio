# CloudInvoice — Technical Writing & Content Design Portfolio

An independent technical writing and content design project for a fictional SaaS invoice approval application.

This portfolio demonstrates structured authoring, DITA/XML, content reuse, documentation validation, UX writing, version control and documentation publishing.

## Live Documentation

[Explore the CloudInvoice Help Center](https://kintayoazeez.github.io/cloudinvoice-technical-writing-portfolio/)

The Help Center features a professional, responsive documentation interface generated from DITA source content using standalone DITA-OT.

## Visual Portfolio

### Published Help Center

[![CloudInvoice Help Center desktop homepage](screenshots/publishing/styled-live-homepage.png)](https://kintayoazeez.github.io/cloudinvoice-technical-writing-portfolio/)

The published interface presents DITA-generated documentation with responsive navigation and a consistent visual hierarchy.

### Documentation and responsive layout

| Evidence | Demonstrated competency |
| --- | --- |
| [Invoice rejection](screenshots/publishing/styled-live-invoice-rejection.png) | Rendered reusable content and product guidance |
| [Invoice correction](screenshots/publishing/styled-live-invoice-correction.png) | User-focused guidance and key-based cross-references |
| [Mobile layout](screenshots/publishing/styled-live-mobile.png) | Responsive documentation delivery |

<img src="screenshots/publishing/styled-live-mobile.png" alt="CloudInvoice Help Center mobile layout" width="280">

### Version control and release evidence

| Evidence | Demonstrated competency |
| --- | --- |
| [Merged pull request](screenshots/version-control/website-pr-merged.png) | Branch-based change management |
| [Successful deployment](screenshots/version-control/styled-pages-deployment.png) | GitHub Pages release verification |
| [Documentation QA report](qa/validation-report.md) | Validation, troubleshooting, publishing and manual production testing |

[View the website customization pull request](https://github.com/kintayoazeez/cloudinvoice-technical-writing-portfolio/pull/1).

### Oxygen XML Editor — structured authoring

![DITA map in Oxygen XML Editor Text mode](screenshots/authoring/dita-map-text.png)

The DITA map organizes documentation topics and defines keys for reusable content and cross-references.

![Invoice rejection DITA source showing conkeyref](screenshots/authoring/invoice-rejection-text.png)

The invoice rejection topic uses `conkeyref` to reference centrally maintained content.

| Evidence | Demonstrated competency |
| --- | --- |
| [Invoice rejection — Author mode](screenshots/authoring/invoice-rejection-author.png) | Structured authoring and rendered reusable content |
| [Shared content — Author mode](screenshots/authoring/shared-content-author.png) | Centralized content maintenance |

### Validation and publishing evidence

![Successful DITA map validation in Oxygen XML Editor](screenshots/quality-assurance/dita-map-validation.png)

| Evidence | Demonstrated competency |
| --- | --- |
| [DITA map validation](screenshots/quality-assurance/dita-map-validation.png) | Documentation validation and completeness checks |
| [Successful WebHelp transformation](screenshots/quality-assurance/webhelp-build-success.png) | Local publishing verification and transformation log review |

Oxygen XML Editor was used for structured authoring, DITA validation and local WebHelp publishing verification. The public Help Center was generated using standalone DITA-OT 4.4.1 and enhanced with custom CSS, JavaScript and PowerShell automation. Evaluation-version WebHelp output is not hosted on the public website.

## Project Objectives

- Create clear, accurate and user-focused product documentation.
- Apply structured authoring principles using DITA/XML.
- Implement reusable content and key-based references.
- Maintain consistency between product documentation and user interface content.
- Apply documentation validation and quality assurance practices.
- Manage documentation changes using Git and GitHub.
- Publish responsive online documentation with accessibility considerations.
- Demonstrate UX writing and content design judgment.

## Tools and Technologies

| Tool | Purpose |
| --- | --- |
| Oxygen XML Editor | DITA authoring and validation |
| DITA/XML | Structured content authoring |
| DITA-OT 4.4.1 | Documentation transformation and publishing |
| Git | Version control and change management |
| GitHub | Repository hosting and collaboration workflows |
| GitHub Pages | Public documentation hosting |
| HTML5 | Documentation output |
| CSS | Responsive styling and visual presentation |
| JavaScript | Interactive navigation and layout enhancement |
| PowerShell | Publishing automation |
| Markdown | Project documentation and UX writing case study |

## Documentation Samples

| Document | Description |
| --- | --- |
| [DITA map](cloudinvoice-help.ditamap) | Documentation structure and key definitions |
| [Invoice rejection](topics/invoice-rejection.dita) | Product guidance for invoice rejection |
| [Invoice correction](topics/invoice-correction.dita) | Guidance for correcting and resubmitting rejected invoices |
| [Reusable content](reuse/shared-content.dita) | Centrally maintained documentation content |
| [UX writing case study](ux-writing/invoice-rejection-dialog.md) | Invoice rejection dialog content design |

## Repository Structure

    cloudinvoice-technical-writing-portfolio/
    |
    |-- cloudinvoice-help.ditamap
    |
    |-- topics/
    |   |-- invoice-rejection.dita
    |   |-- invoice-correction.dita
    |
    |-- reuse/
    |   |-- shared-content.dita
    |
    |-- ux-writing/
    |   |-- invoice-rejection-dialog.md
    |
    |-- customization/
    |   |-- cloudinvoice.css
    |   |-- cloudinvoice.js
    |   |-- build-website.ps1
    |
    |-- docs/
    |   |-- assets/
    |   |-- topics/
    |   |-- index.html
    |   |-- commonltr.css
    |   |-- commonrtl.css
    |   |-- LICENSE.txt
    |   |-- NOTICES.txt
    |   |-- THIRD-PARTY-NOTICES.txt
    |   |-- .nojekyll
    |
    |-- qa/
    |   |-- validation-report.md
    |
    |-- screenshots/
    |   |-- authoring/
    |   |-- publishing/
    |   |-- quality-assurance/
    |   |-- version-control/
    |
    |-- .gitignore
    |-- README.md

## Product Context

CloudInvoice is a fictional SaaS application used to demonstrate documentation for invoice approval workflows.

The documented product requirements are:

- Assigned approvers can reject submitted invoices.
- Approvers must provide a rejection reason when rejecting an invoice.
- Rejected invoices are returned to employees for correction.
- Employees can review the rejection reason.
- Employees can correct rejected invoices and resubmit them for approval.

These requirements provide the foundation for both the technical documentation and the UX writing case study.

## Structured Authoring and Content Reuse

The documentation uses DITA concept topics organized through a DITA map.

Implemented DITA features include:

- Topic-based authoring.
- DITA maps and topic references.
- Unique topic and element identifiers.
- Key definitions using `keydef`.
- Key-based cross-references using `keyref`.
- Reusable content using `conkeyref`.
- Centralized maintenance of shared information.
- Separation of source content from presentation.

The invoice rejection requirement is maintained in a shared DITA topic and reused in the invoice rejection documentation.

This approach supports consistency and reduces unnecessary content duplication.

## UX Writing and Content Design

The UX writing case study examines an invoice rejection dialog and proposes clearer, more actionable interface content.

The case study covers:

- Dialog titles.
- Confirmation messages.
- Field labels.
- Helper text.
- Validation messages.
- Primary and secondary buttons.
- Success messages.
- Terminology consistency.
- Accessibility considerations.
- Stakeholder clarification questions.
- Alignment between UI content and product documentation.

The proposed content prioritizes clarity, accuracy, conciseness, consistency and user needs.

[Read the complete UX writing case study](ux-writing/invoice-rejection-dialog.md).

## Professional Help Center

The published documentation includes a custom responsive Help Center interface built on DITA-OT HTML5 output.

### Website Features

- Professional SaaS documentation layout.
- Consistent typography and visual hierarchy.
- Responsive desktop, tablet and mobile presentation.
- Expandable sidebar navigation.
- Active page highlighting.
- Breadcrumb navigation.
- Interactive documentation cards.
- Clickable header and footer navigation.
- Keyboard navigation and visible focus indicators.
- Skip-to-content navigation.
- Reduced-motion support.
- Preserved DITA content reuse and cross-references.

The presentation layer is maintained separately from the DITA source content.

### Website Customization

| File | Purpose |
| --- | --- |
| [cloudinvoice.css](customization/cloudinvoice.css) | Visual styling, typography and responsive layouts |
| [cloudinvoice.js](customization/cloudinvoice.js) | Header, sidebar, topic cards, breadcrumbs and footer |
| [build-website.ps1](customization/build-website.ps1) | Automated DITA publishing and presentation enhancement |

The publishing script generates standard DITA-OT HTML5 output and integrates the custom CSS and JavaScript assets.

The original DITA-generated topic content is preserved.

The navigation configuration currently supports the two documentation topics included in this project.

## Documentation Quality Assurance

The project applies a structured documentation QA workflow.

### Source Validation

- XML well-formedness checks.
- DITA structural validation.
- DITA map completeness checks.
- Duplicate identifier checks.
- Key definition and reference checks.
- Cross-reference verification.
- Content reuse verification.
- Terminology and editorial review.

### Publishing Verification

- Review of transformation logs.
- Verification of generated HTML5 output.
- Inspection of rendered topic content.
- Verification of reused content.
- Navigation and cross-reference testing.
- Review of third-party licensing files.

### Website Testing

Local browser testing covers:

- Homepage and topic page rendering.
- Header navigation.
- Expandable sidebar sections.
- Active page highlighting.
- Homepage topic cards.
- Breadcrumb navigation.
- Internal cross-references.
- Footer links.
- Keyboard navigation.
- Responsive layout behavior.

These checks support documentation quality and usability without claiming formal accessibility certification or measured usability outcomes.

[Read the complete documentation QA report](qa/validation-report.md).

## Version Control and Collaboration

Git and GitHub are used to manage documentation and website changes.

Practiced workflows include:

- Repository initialization.
- Branch-based development.
- Staging and committing changes.
- Reviewing file differences.
- Pull requests.
- Simulated documentation review.
- Merge conflict resolution.
- Commit recovery.
- Reverting changes.
- Stashing work in progress.
- Release preparation.

The public repository contains the curated portfolio project. Additional Git training exercises and simulated collaboration workflows were conducted separately.

## Publishing Workflow

The website is generated using standalone DITA-OT 4.4.1 and enhanced through reusable CSS, JavaScript and PowerShell automation.

### Prerequisites

- Windows.
- Java Development Kit 17.
- Standalone DITA-OT 4.4.1.
- Git.
- PowerShell.

The current publishing script expects DITA-OT to be installed in:

    %USERPROFILE%\dita-ot-4.4.1

### Generate the Website

From the repository root, run:

    powershell -NoProfile -ExecutionPolicy Bypass -File customization\build-website.ps1

The publishing script:

1. Locates the DITA map and DITA-OT installation.
2. Removes previous temporary styled build output.
3. Generates standard HTML5 documentation.
4. Copies the custom CSS and JavaScript assets.
5. Integrates the presentation assets into the generated pages.
6. Preserves the required third-party licensing files.
7. Creates the GitHub Pages `.nojekyll` file.
8. Opens the generated homepage for local review.

The generated website is available in:

    out/styled-html5/

### Prepare for Deployment

After reviewing and testing the generated website, copy the output into the GitHub Pages publishing directory:

    xcopy "out\styled-html5\*" "docs\" /E /H /I /Y

Review the resulting changes before committing them.

For this project, GitHub Pages publishes the `/docs` directory from the `main` branch.

The DITA source remains the authoritative source for product documentation. Generated HTML files are maintained through the publishing workflow.

## Third-Party Licensing

The published documentation uses standalone DITA-OT HTML5 output and associated stylesheets.

Relevant third-party licensing and attribution information is preserved in:

- [License](docs/LICENSE.txt)
- [Notices](docs/NOTICES.txt)
- [Third-party notices](docs/THIRD-PARTY-NOTICES.txt)

## Demonstrated Competencies

- Technical writing.
- Structured authoring.
- DITA/XML.
- Oxygen XML Editor.
- Topic-based documentation.
- Content reuse.
- Information architecture.
- UX writing.
- Content design.
- Terminology consistency.
- Documentation quality assurance.
- Git and GitHub workflows.
- Documentation publishing.
- Responsive documentation design.
- Publishing automation.

## About the Author

**Abdulazeez Atoyebi**

Tampere, Finland

Engineering and ICT background with experience in AI content evaluation, academic research, technical writing and structured documentation.

Interested in technical writing, content design, SaaS documentation and AI-assisted documentation workflows.

- [GitHub profile](https://github.com/kintayoazeez)
- [Technical writing portfolio](https://github.com/kintayoazeez/cloudinvoice-technical-writing-portfolio)
- [Live documentation](https://kintayoazeez.github.io/cloudinvoice-technical-writing-portfolio/)
- [UX writing case study](ux-writing/invoice-rejection-dialog.md)
