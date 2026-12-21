# UX Writing Case Study: Invoice Rejection Dialog

## Project context

**Product:** CloudInvoice — fictional enterprise SaaS application

**Role:** Technical writer and content designer — independent project

**Scope:** Confirmation dialog, field labels, helper text, validation messages and success feedback.

## 1. Problem statement

The original invoice rejection dialog uses generic interface language that does not clearly communicate the action, its consequences or the information required from the approver.

This creates potential uncertainty and increases the risk of user errors.

## 2. Product requirements

The content design is based on the following simulated product requirements:

- Assigned approvers can reject submitted invoices.
- Approvers must provide a rejection reason.
- Rejected invoices are returned to employees for correction.
- Employees can review the rejection reason, correct rejected invoices and resubmit them for approval.

## 3. Target users

The primary user is an assigned invoice approver who needs to reject an invoice and communicate the reason for rejection.

The secondary user is the employee who receives the rejected invoice and needs to understand what must be corrected.

## 4. Original content

| UI element | Original content |
|---|---|
| Dialog title | Action confirmation |
| Dialog body | Are you sure you want to proceed with this operation? |
| Field label | Comments |
| Primary action | Yes |
| Secondary action | No |
| Helper text | Not specified |
| Validation message | Not specified |
| Success message | Not specified |

## 5. Content audit

| Identified problem | Potential user impact |
|---|---|
| Generic dialog title | Users may not immediately understand the action. |
| Ambiguous confirmation question | Users must rely on previous context to interpret the dialog. |
| Missing consequence explanation | Users may not know what happens to the rejected invoice. |
| Ambiguous field label | Users may provide unrelated comments instead of a rejection reason. |
| Missing required-field indication | Users may attempt to reject an invoice without providing mandatory information. |
| Generic action labels | Users may select an action without fully understanding its effect. |
| Unspecified validation feedback | Users may not know how to correct missing input. |
| Unspecified success feedback | Users may be uncertain whether the operation was completed. |

## 6. Proposed interface content

| UI element | Revised content |
|---|---|
| Dialog title | Reject invoice |
| Dialog body | The invoice will be returned to the employee for correction. |
| Field label | Rejection reason (required) |
| Helper text | Explain why you are rejecting the invoice. |
| Primary action | Reject invoice |
| Secondary action | Cancel |
| Validation message | Enter a rejection reason. |
| Success message | Invoice rejected |

## 7. Editorial rationale

### Clarity

The dialog title and primary action explicitly identify the operation instead of relying on generic confirmation language.

### Actionability

The validation message tells the approver what information is needed to continue.

### Error prevention

The required-field indication communicates the input requirement before the approver attempts to reject the invoice.

### Transparency

The dialog body explains the consequence of rejection so that the approver can make an informed decision.

### Terminology consistency

The term "rejection reason" is used consistently across the proposed interface content and product documentation.

### Conciseness

Unnecessary words and formal expressions are removed without omitting essential product information.

### Accessibility and localization considerations

The proposed content uses plain language, descriptive action labels and complete, translatable messages. Required-field information is communicated through text rather than colour alone.

Implementation would also require verification of accessible field associations, keyboard navigation, focus management and screen reader announcements.

## 8. Proposed validation and feedback states

| Scenario | Proposed content |
|---|---|
| Required rejection reason is missing | Enter a rejection reason. |
| Invoice rejection succeeds | Invoice rejected |

These messages are proposed content. Their placement, timing and triggering conditions require implementation verification.

## 9. Stakeholder clarification questions

Before approving the content for production, I would clarify the following with the product owner, developer and UX designer:

- Are there minimum or maximum character limits for the rejection reason?
- Is whitespace-only input considered invalid?
- When is input validation triggered?
- Is the entered rejection reason preserved if the operation fails?
- Does cancelling the dialog discard entered information?
- Where and how is successful rejection communicated?
- What happens if the approver loses permission while the dialog is open?
- Can invoice rejection be undone?
- How are required fields and validation messages communicated to assistive technologies?

## 10. Documentation alignment

The proposed UI terminology is aligned with the following DITA source files:

- [Invoice rejection](../topics/invoice-rejection.dita)
- [Invoice correction](../topics/invoice-correction.dita)
- [Reusable content](../reuse/shared-content.dita)
- [DITA map](../cloudinvoice-help.ditamap)

The rejection reason requirement is maintained in a centralized DITA content source and referenced through a map-defined key.

Any approved changes to the product requirement or terminology would require an impact assessment covering the interface content, reusable documentation source and dependent topics.

## 11. Proposed quality assurance process

- Verify content against confirmed product requirements.
- Review terminology consistency across the UI and documentation.
- Confirm that validation and success messages correspond to actual system behaviour.
- Review accessibility and localization requirements.
- Validate affected DITA files and references.
- Generate and inspect published documentation.
- Submit approved documentation changes through a version-controlled review workflow.

## 12. Expected outcome

The revised content is intended to improve action clarity, communicate the consequences of rejection, prevent avoidable input errors and maintain consistency between product documentation and interface language.

These are intended improvements, not measured usability results.

## Project limitations

This case study was developed as an independent technical writing and content design exercise. The product, requirements and stakeholder scenarios are simulated.

The proposed interface has not been implemented in a commercial application or evaluated through formal usability testing.

**Author:** Abdulazeez Atoyebi