---
slug: inquiry-crm-handoff
locale: en
title: Export Inquiry & CRM Follow-up Automation
summary: Turn incoming export inquiries from email, forms, and marketplaces into structured CRM records with a reviewed reply draft and a follow-up reminder.
category: sales
status: blueprint
inputs:
  - Inquiry emails and web form submissions
  - Marketplace messages and RFQ notifications
  - Existing CRM accounts, contacts, and deal stages
  - Reply templates and pricing or MOQ rules
outputs:
  - Structured inquiry record (buyer, company, country, product, quantity, deadline)
  - Matched or newly proposed CRM account and contact
  - Intent, urgency, and product-fit tags
  - Reply draft in the buyer's language, queued for review
  - Follow-up task with a due date for the assigned salesperson
humanReviewPoints:
  - Salesperson approves or edits every reply before it is sent
  - Possible duplicate accounts are confirmed by a person before merging
  - Inquiries with unclear products, unusual terms, or large quantities go to the exception queue
integrations:
  - Gmail / Outlook / enterprise mailbox
  - Website forms
  - CRM (HubSpot, Zoho, Salesforce, or a spreadsheet CRM)
  - Team chat notifications (Slack, Lark, WeCom, DingTalk)
acceptanceMetrics:
  - Median first-response time compared with a two-week baseline
  - Share of inquiries with complete CRM fields
  - Share of reply drafts sent with minor or no edits
  - Number of inquiries left without a follow-up after the agreed window
estimatedTimeSaved: Estimated per team from the calculator baseline; review time included
order: 1
targetTeam: Export sales teams and inquiry owners
pilotDuration: Agreed with the team after discovery
humanReviewMode: every
specInput: Inquiry emails, website forms, marketplace RFQs
specWrite: CRM draft, suggested owner, reply draft for review
specReview: Every reply before sending, duplicate accounts, unclear inquiries
todayFlow:
  - Inquiries arrive across email, forms and marketplaces and are read one by one.
  - Details are copied into the CRM, the owner is chosen by experience, and replies reuse old templates.
pilotFlow:
  - Inquiries are parsed into fixed fields, matched to CRM accounts and tagged by intent and urgency.
  - A reply draft in the buyer's language and a follow-up task wait for the salesperson to review.
flowNodes:
  - { title: Trigger, desc: A new inquiry email, form submission or marketplace message is captured with its source. }
  - { title: AI parse & match, desc: Fields are extracted, the buyer is matched to CRM accounts, and intent and urgency are tagged. }
  - { title: System write, desc: A CRM draft, a reply draft and a follow-up task are written as drafts, with before and after values logged. }
  - { title: Human review / exception queue, desc: The salesperson approves or edits the reply; duplicates and unclear inquiries wait in the queue. }
exceptions:
  - { reason: Missing or unreadable attachment, fallback: The inquiry goes to the exception queue as received and the owner is notified. }
  - { reason: Uncertain account match or possible duplicate, fallback: A person confirms the match before any account is merged. }
  - { reason: Unclear product, unusual terms or large quantity, fallback: Routed to the exception queue instead of a drafted reply. }
  - { reason: CRM write fails, fallback: Retried a limited number of times, then queued; the team falls back to the current manual process. }
updated: 2026-12-28
---

## From inbox to a followed-up deal

Export inquiries rarely arrive in one place or one format. A buyer writes a short email, a marketplace sends an RFQ, a form submission leaves out the quantity. The slow part is usually not writing the reply. It is reading, copying, matching the buyer to an existing account, and remembering to follow up.

This blueprint handles the routine part of that chain and leaves judgment with the salesperson.

### Flow

1. **Capture.** A new email, form, or marketplace message triggers the workflow.
2. **Extract.** The message and attachments are parsed into fixed fields: buyer, company, country, product, quantity, target price, and deadline.
3. **Match.** The buyer is matched against CRM accounts by email domain, company name, and past threads. Uncertain matches are flagged.
4. **Classify.** The inquiry is tagged by intent (price check, sample request, bulk order, spam) and urgency.
5. **Draft.** A reply draft is prepared in the buyer's language using your templates and rules, with missing information listed as questions.
6. **Review and sync.** The salesperson reviews the draft. After approval, the CRM record, stage, and follow-up task are updated.

### What stays manual

Pricing decisions, discounts, and commitments on delivery dates stay with your team. The workflow prepares the information and the draft; it does not negotiate.
