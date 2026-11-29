# 04 · UI language

[Contents](README.md)

One visual language for every screen. A screen that breaks it is not done.

Copy is English. The string list is [UI copy](10-ui-copy.md). Do not write a new label in a component.

## Direction and language

- The document is `lang="en"` and `dir="ltr"`.
- There is no language switch. The UI is English.
- Email addresses stay as typed. Times use 24-hour form: `19:00`. Dates use `Sun 29 Nov`.

## Width and touch

- Design width: 390 pixels. One column up to 480. Above that, center a 480-wide white column on a light gray page.
- No separate desktop layout. No side nav.
- Minimum touch target: 44 by 44 pixels.
- Fields are full width, 48 pixels tall. The label sits above the field. Placeholder text is an example, not the label.
- Primary button: full width, 48 pixels, one brand color used for every primary action.
- Secondary button: outline, no fill.
- A destructive action, such as log out or cancel registration, is never the primary color.

## Color

A short palette. Do not copy colors from the reference screenshots. Those screenshots are a behavior reference, not a brand.

| Role          | Use                              |
| ------------- | -------------------------------- |
| Ink           | Primary text, primary button     |
| Secondary ink | Explanations, meta on a card     |
| Line          | Card and field borders           |
| Canvas        | Page background, very light gray |
| Card          | White                            |
| Booked        | Dark green, always with the word |
| Full or error | Dark red, always with the word   |
| Unavailable   | Gray, control not clickable      |

Never rely on color alone. Booked, Full, and Started are written out.

## Type

- Screen title: large, heavy, left aligned.
- Class name: the heavy line on the card.
- Meta: time, teacher, spots. One line if it fits, two if it does not. Never three.
- Body: 16 pixels minimum. Do not shrink type to squeeze a card.

## Class card

The same card on Home and on Schedule.

```
19:00                          Ashtanga
60 min · Tamar                 6/12 spots left
[ Register ]
```

After booking:

```
19:00                          Ashtanga
60 min · Tamar                 Registered
[ Cancel registration ]
```

When the class is full: the word Full, and Register unavailable. No other action.

When the class has ended: it is not on screen. This version has no history.

## Screen order

Every signed-in screen stacks in this order:

1. Top bar
2. Title, if the bar is not enough
3. Content
4. The screen's primary action, if it is not on a list item
5. Bottom bar

A screen-level primary action, such as Save on Edit, stays pinned above the keyboard while the keyboard is open.

## Words

Use these words. Do not drift to near-synonyms.

| Say                  | Do not say                        |
| -------------------- | --------------------------------- |
| Register             | Book, reserve, join, RSVP         |
| Cancel registration  | Remove, delete, leave             |
| Classes              | Schedule, calendar, events        |
| Home                 | Dashboard, feed                   |
| Log out              | Sign out, exit                    |
| Continue with Google | Google login, Sign in with Google |

Empty, error, and success sentences are listed per screen and in [UI copy](10-ui-copy.md). Do not invent them during implementation.

## Motion

- Tab change: swap content. No page transition.
- Date sheet: a sheet from the bottom. Close by dragging down, by the close control, or by picking a day.
- Register: the button locks immediately and reads "Registering…". No other animation.
- No splash, no brand animation, no skeleton gallery. A short load may say "Loading…".
