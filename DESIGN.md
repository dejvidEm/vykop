---
name: Studio Editorial
colors:
  surface: '#fdf8f8'
  surface-dim: '#ddd9d8'
  surface-bright: '#fdf8f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3f2'
  surface-container: '#f1edec'
  surface-container-high: '#ebe7e6'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#444748'
  inverse-surface: '#313030'
  inverse-on-surface: '#f4f0ef'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c9c6c5'
  secondary: '#5d5e5f'
  on-secondary: '#ffffff'
  secondary-container: '#e0dfdf'
  on-secondary-container: '#626363'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#281800'
  on-tertiary-container: '#9b7f57'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c9c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#e3e2e2'
  secondary-fixed-dim: '#c6c6c6'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#464747'
  tertiary-fixed: '#ffddb0'
  tertiary-fixed-dim: '#e2c195'
  on-tertiary-fixed: '#281800'
  on-tertiary-fixed-variant: '#594320'
  background: '#fdf8f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-2xl:
    fontFamily: Epilogue
    fontSize: 120px
    fontWeight: '800'
    lineHeight: 110%
    letterSpacing: -0.04em
  display-xl:
    fontFamily: Epilogue
    fontSize: 80px
    fontWeight: '700'
    lineHeight: 110%
    letterSpacing: -0.03em
  h1:
    fontFamily: Epilogue
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 120%
    letterSpacing: -0.02em
  h2:
    fontFamily: Epilogue
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 130%
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 160%
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 160%
    letterSpacing: 0em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 100%
    letterSpacing: 0.1em
spacing:
  base: 8px
  xs: 4px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
  container-margin: 80px
  gutter: 24px
---

## Brand & Style

The design system is anchored in the concept of "Digital Haute Couture." It prioritizes an editorial aesthetic that mirrors high-end print journalism and luxury fashion archives. The visual narrative is driven by extreme contrasts: expansive negative space balanced against oversized, authoritative typography.

This design system utilizes a **Minimalist-Bold** hybrid style. It strips away unnecessary decoration to allow creative work to take center stage, while using structural asymmetry and a refined color palette to evoke a sense of curated luxury. The goal is to create a UI that feels less like a software interface and more like a physical gallery space—intentional, quiet, and sophisticated.

## Colors

The palette is rooted in a "Warm Monochromatic" foundation. The background is a deliberate departure from clinical white, using a warm off-white to provide a tactile, paper-like quality. 

- **Primary (Deep Black):** Used for core structural elements, primary text, and high-impact containers.
- **Secondary (Soft Gray):** Reserved for metadata, disabled states, and subtle borders.
- **Accent (Warm Sand):** Utilized sparingly for focus states, call-to-action highlights, and storytelling accents.
- **Background (Warm Off-White):** The canvas for the entire experience, ensuring the UI feels premium rather than utilitarian.

## Typography

Typography is the primary vehicle for the brand’s expression. The system employs a "Scale-First" hierarchy where display type is intentionally oversized to create focal points.

- **Headlines:** Use Epilogue (as a surrogate for the bold, geometric nature of Clash Display) for all display and heading levels. Tight tracking and reduced line heights are essential for achieving the editorial "block" look.
- **Body:** Inter provides a utilitarian, clean counterpoint to the expressive headlines. It ensures high readability in long-form studio descriptions.
- **Captions & Labels:** Labels should frequently use uppercase styling with increased letter spacing to denote section headers and metadata, mimicking architectural blueprints or gallery labels.

## Layout & Spacing

This design system utilizes a **12-column fixed-fluid hybrid grid**. The philosophy revolves around "The Breathing Canvas"—using aggressive padding and margins to frame content.

- **Asymmetry:** Layouts should intentionally break the grid. For instance, a headline may span columns 1-8, while the body text starts at column 5 and spans to column 11.
- **Vertical Rhythm:** Large sections are separated by `xl` (128px) spacing to enforce a slow, deliberate scrolling pace. 
- **The "Rule of Thirds":** Align key visual assets to a 3-column sub-grid within the main 12-column structure to create dynamic, unbalanced but harmonious compositions.

## Elevation & Depth

To maintain a premium editorial feel, this design system rejects traditional drop shadows. Depth is achieved through **Tonal Layering** and **Hairline Borders**.

- **High-Contrast Outlines:** Use 1px solid borders in Primary Black or Soft Gray to define interactive regions.
- **Stark Layering:** Elements do not "float" via shadows; instead, they are placed on distinct color blocks. A Warm Sand card on a Deep Black background creates immediate hierarchy without artificial depth.
- **Micro-Z-Index:** Interactive elements may slightly overlap, creating a "collage" effect that feels tactile and curated.

## Shapes

The shape language is strictly **Sharp (0px)**. 

To reinforce the architectural and print-media aesthetic, all buttons, input fields, cards, and image containers utilize 90-degree corners. This sharpness communicates precision, confidence, and modernism. Circular elements are only permitted for functional icons or specific branding badges (stamps), creating a rare and intentional visual contrast.

## Components

- **Buttons:** Primary buttons are solid Deep Black with Warm Off-White text, featuring sharp corners and a 1px border. The hover state should involve a color flip to Warm Sand.
- **Inputs:** Use minimal bottom-border-only fields. Labels should be small, uppercase, and positioned above the field in Soft Gray.
- **Cards:** Cards should have no background or borders by default, using the 12-column grid to define their space. Borders are only used when multiple pieces of content need explicit separation.
- **Chips/Tags:** Small, sharp-edged rectangles with a Soft Gray border. These act as "metadata stamps" for project categories.
- **Navigation:** A minimalist top-bar with generous vertical padding. Links utilize a "strikethrough" or "underline" hover effect rather than color changes to maintain the editorial vibe.
- **Project Grid:** Asymmetrical masonry layouts for portfolio items, varying between 1-column and 2-column spans to keep the visual interest high.