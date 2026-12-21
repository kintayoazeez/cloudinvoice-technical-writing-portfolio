# Documentation Quality Assurance Report

## 1. Project overview

- Project: CloudInvoice
- Author: Abdulazeez Atoyebi
- Validation date: 21 December 2026
- Scope: Independent fictional SaaS documentation project
- Authoring tool: Oxygen XML Editor 29
- Publishing engine: DITA Open Toolkit 4.4.1

## 2. DITA validation

Validation was performed using the Validate and Check for Completeness feature in Oxygen XML Editor.

The following checks were enabled:

- Default validation scenarios on referenced DITA resources
- Existence of referenced non-DITA resources
- Links to topics not referenced in DITA maps
- Duplicate topic IDs
- Duplicate key definitions
- Unreferenced key definitions
- Table layout problems

### Initial findings

The initial completeness check reported four duplicate topic ID errors and one reference warning.

The suspected cause was the simultaneous presence of the original training project and the portfolio project in the Oxygen environment.

### Corrective actions

1. Closed existing document and map tabs.
2. Restarted Oxygen XML Editor.
3. Isolated the portfolio DITA map.
4. Verified the portfolio file paths.
5. Repeated the completeness check.

No DITA source modifications were required.

### Retest results

Oxygen displayed a successful validation status. The previously reported errors and warning were no longer displayed.

The results support the suspected mixed-map context explanation, although the exact root cause was not independently confirmed.

## 3. Content reuse and cross-reference verification

The following functionality was verified:

- DITA map topic organization
- Key definitions and key resolution
- Reusable rejection reason content
- Content reference resolution through conkeyref
- Key-based cross-references between documentation topics
- Consistent rejection terminology

## 4. WebHelp publishing verification

A local WebHelp Responsive transformation was performed to evaluate the publishing workflow.

| Check | Result |
|---|---|
| Oxygen XML WebHelp version | 29.0 |
| DITA-OT version | 4.4.1 |
| Build duration | 21 seconds |
| Build status | Successful |
| Process exit code | 0 |
| Reported errors | 0 |
| Reported warnings | 0 |

The generated output was reviewed for topic rendering, reusable content, cross-references, navigation, search functionality and light and dark display modes.

Evaluation-version WebHelp output is not distributed through the public repository.

## 5. Standalone HTML5 publishing

The public documentation was generated using standalone DITA Open Toolkit 4.4.1 and Java 17.

The publishing workflow includes:

- DITA-to-HTML5 transformation
- Custom CSS and JavaScript
- Responsive documentation layout
- Reproducible PowerShell build script
- Preservation of applicable third-party license and notice files
- GitHub Pages deployment

The website customization did not require modifications to the DITA source content.

## 6. Production quality assurance

The following manual checks passed during the production website review:

| Test | Result |
|---|---|
| Public website accessibility | Pass |
| HTTPS connection | Pass |
| Homepage rendering | Pass |
| Invoice rejection topic navigation | Pass |
| Invoice correction topic navigation | Pass |
| Reusable content rendering | Pass |
| Cross-reference navigation | Pass |
| Desktop layout | Pass |
| Responsive mobile layout | Pass |
| Sidebar navigation | Pass |
| Stylesheet and script loading | Pass |
| GitHub Pages deployment | Pass |

### Production evidence

- [Help Center homepage](../screenshots/publishing/styled-live-homepage.png)
- [Invoice rejection topic](../screenshots/publishing/styled-live-invoice-rejection.png)
- [Invoice correction topic](../screenshots/publishing/styled-live-invoice-correction.png)
- [Responsive mobile layout](../screenshots/publishing/styled-live-mobile.png)

## 7. Version control and release verification

Website customization was implemented on a dedicated Git feature branch and integrated through a GitHub pull request.

The release workflow included:

- Feature branch development
- Staged change inspection
- Source content integrity verification
- Pull request documentation
- Merge into the main branch
- GitHub Pages deployment verification
- Manual production quality assurance

### Release evidence

- [Merged pull request](../screenshots/version-control/website-pr-merged.png)
- [Successful deployment](../screenshots/version-control/styled-pages-deployment.png)
- [Pull request on GitHub](https://github.com/kintayoazeez/cloudinvoice-technical-writing-portfolio/pull/1)

## 8. Scope and limitations

This report documents quality assurance activities performed for an independent fictional SaaS documentation project.

Validation and functional testing were performed by the project author. The pull request workflow demonstrates version control practices but does not represent an independent peer review.

The project has not undergone formal usability testing or comprehensive accessibility certification.

Oxygen authoring and validation screenshots are retained locally pending clarification of public sharing permissions.

## 9. Conclusion

The DITA documentation passed the final Oxygen completeness check, and the standalone HTML5 documentation was successfully published and deployed.

Manual production checks confirmed the expected documentation content, navigation, responsive layout and content reuse behavior within the tested scope.

[View the live CloudInvoice Help Center](https://kintayoazeez.github.io/cloudinvoice-technical-writing-portfolio/)