---
name: NTHU SA Static Resource Index
description: A restrained public file browser for NTHU Student Association assets.
colors:
  primary: "#6E619C"
  primary-hover: "#5D4F8B"
  primary-active: "#4D4076"
  on-primary: "#FFFFFF"
  background: "#FFFFFF"
  surface: "#FFFFFF"
  surface-sunken: "#F3F3F7"
  surface-hover: "#F3F3F7"
  surface-active: "#DCDBE6"
  border: "#2D26501F"
  text-primary: "#303031"
  text-secondary: "#4D4D4E"
  text-tertiary: "#6C6C6D"
  text-muted: "#8A8B8C"
  footer-bg: "#303031"
  text-primary-dark: "#F1F3F5"
  text-secondary-dark: "#D1D1D2"
typography:
  display:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: clamp(28px, 3.5vw, 44px)
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.025em
  headline:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: 4px
  md: 6px
  lg: 8px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 40px
  4xl: 64px
components:
  search-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: 40px
  folder-navigation-item:
    textColor: "{colors.text-tertiary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 36px
  file-browser:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.lg}"
  footer:
    backgroundColor: "{colors.footer-bg}"
    textColor: "{colors.text-secondary-dark}"
    typography: "{typography.body}"
    padding: 64px 40px 24px
---

# Design System: NTHU SA Static Resource Index

## Overview

**Creative North Star: "The Public Resource Index"**

This system turns a simple static repository into a precise public workspace. The visitor reaches the search, current path, folders, and file actions without passing through promotional content. Neutral Tool UI provides the authority; the official student-association mark provides the identity.

White surfaces, one purple action color, and quiet borders carry the hierarchy. Density is purposeful rather than decorative, while open spacing around the directory prevents the interface from feeling like a raw server listing.

**Key Characteristics:**

- Task-first file discovery with no marketing hero.
- Restrained purple, neutral text, and fine borders.
- Direct URLs preserved from the repository structure.
- Consistent keyboard, touch, light, and dark states.

## Colors

The palette uses a single purple accent over white and purple-gray neutrals. Dark mode follows the same semantic roles and never introduces a second accent.

### Primary

- **Official Purple:** The sole action and selection color for links, active navigation, focus, and file icons.
- **Action Hover / Active:** Deeper purple steps for pointer and pressed states.

### Neutral

- **Page White:** Page, controls, and primary file surfaces.
- **Sunken Purple Gray:** Folder sidebar, table header, notices, and recessed regions.
- **Charcoal Type:** Primary headings and file names.
- **Neutral Text:** Secondary copy, metadata, labels, and disabled-looking supporting information.
- **Fine Purple Border:** Structural separation without shadows.
- **Footer Charcoal:** The shared full-page closing surface.

**The One Accent Rule.** Purple is reserved for actions, active states, focus, and official identity; status and decoration do not create competing accent systems.

## Typography

**Display Font:** Inter with Noto Sans TC and system fallbacks.  
**Body Font:** Inter with Noto Sans TC and system fallbacks.  
**Label Font:** The same family at medium weight.

The pairing keeps English filenames precise and Traditional Chinese copy readable. Numeric counts use tabular figures, and filenames preserve the source spelling instead of inventing friendly labels.

### Hierarchy

- **Display:** 600 weight, fluid 28–44px; the main task statement.
- **Headline:** 600 weight, 22px; the browser section title.
- **Title / File Name:** 500 weight, 14px; actionable directory entries.
- **Body:** 400 weight, 15px and 1.6 line-height; paragraphs and UI copy.
- **Label:** 500 weight, 14px; buttons, folder items, and compact controls.
- **Metadata:** 12–13px; counts, type, size, and supporting paths.

**The Content Before Chrome Rule.** Typography should identify the task and file before any decoration, illustration, or branding device.

## Layout

Use a centered 1200px shell with 40px desktop gutters, 24px tablet gutters, and 16px phone gutters. The page uses a compact header, task introduction, one bordered browser, then the complete dark footer.

The directory browser is a 230px folder rail plus a flexible file list on wide screens. At 768px and below, the folder rail becomes a horizontally scrollable control strip and the file rows reduce to name plus actions. Touch-oriented controls and fields become 44px tall. At 520px and below, the footer becomes a single column.

## Elevation & Depth

Surfaces remain flat. Hierarchy comes from fine borders, small tonal shifts, and predictable spacing. Shadows are not used on cards, rows, or the directory frame.

**The Flat Workspace Rule.** Do not add elevation to persistent content. A surface needs a shadow only if it becomes a true floating overlay.

## Shapes

Use 4px corners for compact utility controls, 6px for buttons, inputs, and navigation items, and 8px for the search panel and directory frame. Folder and file glyphs sit inside lightly bordered 36px squares, while circular or fully pill-shaped controls are not part of this file browser.

## Components

### Inputs / Fields

- **Style:** White fill, fine purple-gray border, 6px radius, 40px desktop height.
- **Touch:** 44px height and at least 16px text at 768px and below.
- **Focus:** Purple border with a restrained, 2px-tinted focus ring.
- **State:** A 44px clear control appears only when a query is present.

### Folder Navigation

- **Style:** Transparent at rest on a sunken surface; 36px desktop and 44px touch height.
- **Hover:** Neutral surface hover with primary text.
- **Active:** Purple-gray active fill with darker purple text.
- **Mobile:** A horizontally scrollable row without nested indentation.

### File Rows

- **Shape:** Border-separated rows in one large directory frame.
- **Name:** A file icon, source filename, and optional source path.
- **Metadata:** Type and size on desktop; hidden on narrow screens to protect the filename.
- **Actions:** Separate new-tab and download icon buttons with accessible labels.

### Footer

- **Style:** Full-width charcoal surface with high-contrast heading and secondary link text.
- **Layout:** 2fr–1fr–1fr on desktop, two links columns on tablet, one column on phones.

## Do's and Don'ts

### Do:

- **Do** generate file data during build from `public/`.
- **Do** preserve exact file names and public paths.
- **Do** show an actionable empty state for searches with no results.
- **Do** keep visible mobile controls at least 44px in both dimensions.

### Don't:

- **Don't** add server-side dependencies for directory enumeration.
- **Don't** turn file icons, cards, or branding into decorative visual clutter.
- **Don't** hide necessary file actions behind hover-only behavior.
- **Don't** introduce another accent color for folders or asset categories.

