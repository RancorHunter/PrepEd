# Native iOS accessibility and appearance audit

**Date:** 2026-12-28  
**Status:** implementation review complete; device/manual acceptance remains open.

## Implemented

- Persisted System / Light / Dark selection using device-local `@AppStorage`; the setting is independent of account and certification namespaces.
- Removed the root forced-dark appearance and replaced fixed dark backgrounds/text with semantic system background, secondary background, label, and secondary-label colors.
- Selected contrasting ice-blue accents for light and dark appearances.
- Kept standard SwiftUI text styles for content so Dynamic Type can scale them. The remaining fixed-size 46-point completion icon is decorative and hidden from accessibility.
- Added accessible account-button label, hint, and a 44×44-point minimum target.
- Added a 44×44-point minimum target and descriptive hint to the bookmark action.
- Added question-option labels and selection hints; selected options expose the selected trait.
- Marked question titles as headings.
- Marked the countdown as frequently updating and gave it a complete spoken time label.
- Added hints to submit and skip actions and combined the progress metric group.

## Accent contrast calculation

The custom accent RGB values were evaluated using the WCAG relative-luminance contrast formula:

| Appearance | Foreground accent | Reference background | Calculated ratio |
|---|---|---|---:|
| Light | #0A5985 | #FFFFFF | 7.55:1 |
| Light | #0A5985 | #F2F2F7 | 6.77:1 |
| Dark | #6BC7F0 | #1C1C1E | 8.96:1 |
| Dark | #6BC7F0 | #2C2C2E | 7.34:1 |

These calculations cover the explicit accent colors against representative system surfaces. They do **not** establish contrast compliance for every semantic color, overlay, disabled state, image, or runtime surface. Full screenshot-based contrast validation remains required.

## Manual acceptance still required

Run on supported iPhone and iPad hardware, with VoiceOver and accessibility settings enabled:

1. VoiceOver traversal from the certification library through each certification card, account settings, every study mode, question, option, feedback, rationale, progress, and exam review.
2. Verify the reading order, headings, button names, hints, selected state, focus after submitting/advancing, modal focus containment, and no focus loss after sheet dismissal.
3. Test Dynamic Type at the largest accessibility sizes, including long stems, rationales, reference URLs, and multi-line answer options.
4. Test light, dark, and system appearances at standard and increased contrast; verify disabled, selected, correct, incorrect, warning, and timer states.
5. Verify 44×44-point minimum targets for every essential control, including toolbar, bookmark, close, and navigation controls.
6. Test external keyboard navigation, Full Keyboard Access, switch control, and iPad pointer interactions.
7. Test portrait/landscape, split view, iPad multitasking, and narrow iPhone widths without clipping or horizontal overflow.
8. Verify that VoiceOver does not announce every countdown tick unnecessarily; the timer should remain discoverable and meaningful when focused.
9. Test Reduce Motion and system contrast settings.
10. Record OS version, device model, accessibility settings, screenshots, and every defect/fix.

## Disposition

The source-level implementation has been improved, and the explicit accent colors meet the calculated contrast thresholds against the listed reference surfaces. The full accessibility gate is **not closed** until the manual device matrix is executed and recorded. Simulator success alone does not replace VoiceOver/device acceptance.
