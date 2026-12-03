# macOS Design Guide

The library targets macOS 27 Desktop. Apple HIG informs platform interactions and information architecture. Web component dimensions follow Glisse 1.0.2. Record the sources for borders and materials separately.

| Evidence | Current use |
| --- | --- |
| Glisse 1.0.2 | Published dimensions and default geometry for corresponding web components. |
| Apple HIG | Navigation, keyboard access, window organization and visible focus. |
| macOS UI Kit | The four core controls have not been measured directly against official macOS 27 nodes. |
| AppKit measurements | Button push-style layout dimensions recorded on macOS 27.2.1, with the system build and appearance. |
| Third-party measurements | Historical measurements used to compare changes. |
| Web approximations | CSS materials, window decoration, fixed-proportion panes, toolbars and documentation examples. Imported swatches retain their provenance. |

## Principles

Keep content legible, interactions predictable and focus clear. Record whether a rule comes from Apple guidance, third-party measurement or a project-defined web approximation. Do not present web approximations as Apple certification.

## Cross-component rules

Reuse semantic variables and actual component APIs. Maintain keyboard semantics and distinct focus, selected and disabled states. Confirm changes in the design system before downstream adoption. Preserve light/dark appearance and reduced-motion behavior.

## Component sizes

- Button, Text Field, Search Field and Select offer 28 / 32 / 40 px and default to 40 px.
- Segmented Control and Stepper use the same sizes and default to 32 px.
- Checkbox is 20 × 20 px, Switch is 62 × 26 px, and Slider is 40 px high.
- The default sidebar is 240 px wide. Menu row minimums are 24 / 30 / 46 px.
- Toolbar dimensions follow the macOS 27 Figma nodes: Medium 24 px and XL 36 px. Menu items are at least 32 px high.

## Static component verification

- Use Apple HIG and public APIs for behavior. Use the Glisse 1.0.2 package for web geometry and native nodes or measurements for platform comparison. Capture the OS version, control style, size, state, appearance, background and display scale.
- Measure the layout bounds, visible outline, corner radius, padding, text baseline and icon bounds separately. Record native points, screenshot pixels and CSS pixels in separate columns. Mark estimates and unresolved comparisons.
- Map semantic colors to each visual role and state. Compare light and dark rendered colors over a recorded background.
- Record the Glisse baseline, applicable native reference, CGP token or CSS rule, measured browser value and difference in each component’s Design Specifications. Mark a specification verified when the comparison and its conditions are recorded.

## Foundations

Detailed values and previews belong to [Color](#/desktop/foundations/color), [Typography](#/desktop/foundations/typography), [Control Geometry](#/desktop/foundations/control-geometry), [Layout](#/desktop/foundations/layout) and [Materials](#/desktop/foundations/materials). For exact component dimensions, use the corresponding component documentation.

## Implementation

Use [Design Tokens](#/desktop/tokens) for data, scope and exports, and [AI Integration](#/desktop/resources/ai-integration) for assistant instructions. Record the baseline and browser comparison before updating the corresponding tokens.
