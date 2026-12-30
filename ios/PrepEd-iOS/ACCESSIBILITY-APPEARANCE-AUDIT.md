# Native iOS accessibility and appearance audit

**Date:** 2026-12-30  
**Status:** dynamic appearance and increased-contrast implementation updated; simulator screenshot validation is automated; physical-device/manual acceptance remains open.

## Implemented

- Persisted System / Light / Dark selection using device-local `@AppStorage`; the setting is independent of account and certification namespaces.
- Removed the root forced-dark appearance. Graphite & Ice Blue uses dynamic UIKit trait providers for light, dark, and increased-contrast variants, including backgrounds, surfaces, primary/muted text, accents, status colors, and card borders.
- Added explicit high-contrast colors for light and dark appearance; standard and high-contrast text/accent colors are measured against the actual app background.
- Kept standard SwiftUI text styles for content so Dynamic Type can scale them. The remaining fixed-size 46-point completion icon is decorative and hidden from accessibility.
- The CI screenshot gate now relaunches the app after each simulator appearance/content-size/contrast change, checks that light and dark screenshots differ, and verifies material Dynamic Type and increased-contrast changes. The prior run's first screenshots were identical because the app was not relaunched after trait changes.
- Added accessible account-button label, hint, and a 44×44-point minimum target.
- Added a 44×44-point minimum target and descriptive hint to the bookmark action.
- Added question-option labels and selection hints; selected options expose the selected trait.
- Marked question titles as headings.
- Marked the countdown as frequently updating and gave it a complete spoken time label.
- Added hints to submit and skip actions and combined the progress metric group.

## Accent contrast calculation

The custom accent RGB values were evaluated using the WCAG relative-luminance contrast formula:

| Appearance | Foreground | Reference background | Calculated ratio |
|---|---|---|---:|
| Light | Accent #12668B | Background #F3F7FA | 5.91:1 |
| Light | Accent #12668B | Surface #FFFFFF | 6.37:1 |
| Light | Muted text #5E7380 | Background #F3F7FA | 4.60:1 |
| Light | Primary text #182B38 | Background #F3F7FA | 13.52:1 |
| Dark | Accent #7CC9EF | Background #101820 | 9.76:1 |
| Dark | Accent #7CC9EF | Surface #1B2833 | 8.20:1 |
| Dark | Muted text #A8BAC6 | Background #101820 | 8.95:1 |
| Dark | Primary text #EDF4F8 | Background #101820 | 16.10:1 |
| High-contrast light | Accent #064A6A | Background #F3F7FA | 8.88:1 |
| High-contrast light | Muted text #384E5B | Background #F3F7FA | 8.09:1 |
| High-contrast dark | Accent #A4E3FF | Background #0A1016 | 13.66:1 |
| High-contrast dark | Muted text #D5E3EC | Background #0A1016 | 14.59:1 |

These calculations use the RGB values in PrepEdPalette and WCAG relative luminance. They cover the listed text/accent pairs only; they do **not** establish contrast compliance for every overlay, disabled state, image, or runtime surface. The screenshot gate checks actual rendered differences, but full contrast compliance still requires visual review.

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
