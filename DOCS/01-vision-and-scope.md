# 01 · Vision and scope

[Contents](README.md)

## The sentence

A person signs in, sees when a class is, takes a spot, and can tell what they are booked into. That is the whole product.

## Who it is for

Someone who already knows the studio, or was sent the link, and wants a spot in a class. They are on a phone.

## What success looks like

A new user finishes their first booking within three minutes of opening the link, without help. A returning user opens Home and sees their next class without scrolling.

## In scope

| Capability                  | Why it is here                                          |
| --------------------------- | ------------------------------------------------------- |
| Landing                     | A front door, and one sentence about what the site does |
| Email and password log in   | Returning user                                          |
| Email and password register | New user                                                |
| Continue with Google        | Shorter sign-up on a phone                              |
| Forgot password             | Without this, an email account gets stuck               |
| Home                        | Answers "when is my class"                              |
| Schedule and booking        | The core action                                         |
| Cancel a booking            | Without this, a mistake cannot be fixed                 |
| Profile, edit, log out      | Identity and control of the account                     |

## Scope boundary

The product is the six screens in the [contents](README.md). Do not add a screen, a tab, or a feature that is not specified there.

Reference screenshots are a behavior reference for those screens only. Ignore every other control in them. Do not spec it, and do not mention it in the UI.

## Version boundaries

- One person, one account. No booking for someone else. No families.
- A class is a single session. No "8-week course" and no auto-booking a series.
- Capacity is enforced on the server. The screen only displays it.
- No admin interface. The schedule is loaded outside this UI. See [Decisions](09-decisions.md).
- No product analytics beyond knowing that a booking succeeded.

## Product principles

1. One primary job per screen. Home: see the next class. Schedule: book. Profile: see and edit.
2. No booking without a session, and no schedule without a session. No guest checkout that leaves a half-built account.
3. State is always written in words: booked, spots left, full, started, outside the window.
4. Cancel sits on the same card that shows the booking. It is not hidden in a menu.
5. English, left to right, no language switch.

## Success measures, once the site is live

These are product measures, not a build task for this version:

- Of people who tap Register, more than 70% get a confirmed booking.
- Time to first booking for a new account: under three minutes.
- Manual messages of the kind "I could not book" or "I cannot find my class" go down after launch. There is no numeric target until there is a baseline.
