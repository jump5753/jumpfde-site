---
slug: multilingual-sku-listing
locale: en
title: Multilingual SKU Listing & Spec Verification
summary: Normalize product specs from supplier sheets and images, then prepare listing drafts per marketplace and language, with conflicts flagged for review.
category: catalog
status: blueprint
inputs:
  - Supplier spec sheets, spreadsheets, and product images
  - Existing SKU master data and naming rules
  - Marketplace listing templates and category requirements
  - Target languages and unit conventions per market
outputs:
  - One normalized spec table per SKU with units converted
  - Listing drafts (title, bullets, attributes, description) per channel and language
  - Conflict report where sources disagree on size, material, weight, or certification
  - Checklist of missing required attributes before publishing
humanReviewPoints:
  - Catalog manager resolves every flagged spec conflict
  - Claims about certification, safety, or compliance are confirmed against documents
  - Final listing is approved before it is published to any marketplace
integrations:
  - Google Sheets / Excel / Airtable
  - PIM or ERP product master
  - Amazon, Shopify, Alibaba.com, and other marketplace listing formats
  - Image storage and asset folders
acceptanceMetrics:
  - Share of sampled listing fields matching the source spec
  - Share of listings published without a post-publication correction
  - Time from receiving supplier specs to an approved listing
  - Number of spec conflicts caught before publishing
estimatedTimeSaved: Estimated per catalog from the calculator baseline; review time included
order: 2
targetTeam: Cross-border catalog and marketplace operations
pilotDuration: Agreed with the team after discovery
humanReviewMode: sample
specInput: Supplier spec sheets, product images, SKU master data
specWrite: Normalized spec table, listing drafts per channel and language
specReview: Conflicts between sources, unit conversions, sampled listing checks
todayFlow:
  - Specs are gathered from supplier sheets, images and chat messages for each new product.
  - Listings are written per marketplace and language, then corrected after buyers report errors.
pilotFlow:
  - Specs are normalized into one table with units converted, and conflicts between sources are flagged.
  - Listing drafts are prepared per channel and language; operators review the flagged differences and a sample.
flowNodes:
  - { title: Trigger, desc: New supplier sheets, images or SKU updates are collected for a listing batch. }
  - { title: AI parse & match, desc: Specs are matched to SKUs, normalized and converted across units and languages. }
  - { title: System write, desc: Listing drafts are written per channel and language as unpublished drafts. }
  - { title: Human review / exception queue, desc: Operators resolve flagged conflicts and check sampled listings before publishing. }
exceptions:
  - { reason: Conflicting values between sources, fallback: Both values are shown side by side and a person decides; nothing is guessed. }
  - { reason: Missing required field or image, fallback: The SKU is listed as incomplete and held back from publishing. }
  - { reason: Unsupported sheet or image format, fallback: The file is queued as unreadable and the operator is notified. }
  - { reason: Marketplace write fails, fallback: The draft stays unpublished and is retried or handled manually. }
updated: 2026-12-28
---

## One source of truth before anything is published

Listing work looks simple until the same product shows up with different dimensions in a supplier sheet, a packaging photo, and an old listing. Multiply that by several marketplaces and languages, and small inconsistencies turn into returns and bad reviews.

This blueprint puts verification before writing.

### Flow

1. **Collect.** Specs are gathered from supplier files, spreadsheets, and images for each SKU.
2. **Normalize.** Values are mapped to your attribute names, and units are converted to the convention of each target market.
3. **Verify.** Sources are compared field by field. Disagreements and missing required attributes are listed in a conflict report.
4. **Draft.** Once the spec table is clean, listing drafts are generated for each channel and language, following each platform's length and format rules.
5. **Review and publish.** The catalog manager checks the drafts and conflict report, then approves publishing.

### Language handling

Localized drafts follow your glossary for product terms, materials, and brand wording, so the same SKU reads consistently across languages. Terms without approved wording are flagged rather than invented.
