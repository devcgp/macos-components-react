# Control Geometry

Component dimensions follow Glisse 1.0.2 and use CSS pixels.

## Component sizes

- Button, Text Field, Search Field and Select offer 28 / 32 / 40 px and default to 40 px.
- Segmented Control and Stepper use the same sizes and default to 32 px.
- Checkbox is 20 × 20 px, Switch is 62 × 26 px, and Slider is 40 px high.
- The default sidebar is 240 px wide. Menu row minimums are 24 / 30 / 46 px.
- Toolbar dimensions follow the macOS 27 Figma nodes: Medium 24 px and XL 36 px. Menu items are at least 32 px high.

## Appearance and materials

Place components inside `data-theme="desktop"` and toggle `.dark` on the root. Colors and states share CSS variables. Content uses solid surfaces. Glass examples use backdrop-filter with a solid fallback. Focus and selection are distinct. Disabled controls retain native semantics and reduced motion removes decorative transitions.

See [Tokens](#/desktop/tokens) for usage and scope.

- [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/)
- [Designing for macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)
- [Apple Design Resources](https://developer.apple.com/design/resources/)
- [Third-party macOS Components](https://github.com/tamnguyenvan/macos-components)
