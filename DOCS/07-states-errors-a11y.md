# 07 · States, errors, and accessibility

[Contents](README.md)

## Every screen has the same five states

If a screen doc is silent, these still apply.

| State      | Rule                                                                                                       |
| ---------- | ---------------------------------------------------------------------------------------------------------- |
| Loading    | Keep the bars if the user is signed in. One line, `Loading…`. Do not show stale cards that could be tapped |
| Empty      | A sentence that says what is missing and, if there is a next step, one button. No illustration requirement |
| Ready      | The layout in the screen doc                                                                               |
| Error      | A sentence and, if a retry can help, `Try again`. Do not clear typed form values                           |
| Submitting | The acted-on control locks and changes its label. A second tap does nothing                                |

## Error sentences

One situation, one sentence. The list is in [UI copy](10-ui-copy.md). Rules:

- Say what happened and what to do, in that order, when both fit in one line.
- Do not blame the user.
- Do not expose server text, stack traces, or "invalid credentials" as a raw code.
- Login failures stay generic. Register's duplicate email does not, because the user is trying to create that address.
- A 409 on booking updates the card. It is not a toast and not a full-page error.

## Forms

- Labels are real `<label>` elements, not placeholders.
- The first invalid field is focused on submit.
- Errors are tied to the field with `aria-describedby`.
- A sheet confirm traps focus until it closes, and returns focus to the button that opened it.
- Show/hide password is a button with an accessible name `Show password` or `Hide password`.

## Motion and sheets

- The date sheet and confirm sheets are dialogs. Escape closes them. The page underneath does not scroll.
- Drag-to-close is extra. The close control is required.
- Respect `prefers-reduced-motion`: no sheet slide, just show and hide.

## Touch and text

- 44 pixel minimum target, including the week-strip day and the show-password icon.
- Text can grow to 200% without a horizontal page scroll. The week strip may scroll horizontally on its own if type is huge; the page does not.
- Contrast of body text and of the Full / Registered words meets WCAG AA against the card.

## Language

`html` has `lang="en"` and `dir="ltr"`. Icon-only controls have an accessible name. The bottom bar items expose `Home`, `Classes`, `Profile`, and the active item exposes current-page state.

## Offline

If the browser reports offline, forms do not pretend to submit. Show `You are offline. Check your connection and try again.` A booking is never queued for later. A delayed register would surprise the user if the class filled.

## Dates

Format dates in `Asia/Jerusalem` even if the phone is set to another zone. A traveler should see the studio's time, because that is when the class happens. Do not show a second, device-local time. It reads as a bug.

## Privacy on screen

- Password fields are masked by default.
- No screen lists other students.
- Logging, if added, does not include passwords, reset tokens, or the Google authorization code.
