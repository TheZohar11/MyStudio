# 09 · Decisions

[Contents](README.md)

Locked means "do not relitigate during the build". Open means "do not invent an answer in code".

## Locked

| Decision             | Choice                                         | Why                                                                               |
| -------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------- |
| Product shape        | Mobile-first website                           | The job is a link the studio can send. An app-store install is a worse front door |
| Language             | English, left to right                         | Chosen for this version. No switch, so layout is not built twice                  |
| Studio model         | One studio, one location                       | The reference branch picker is a second product                                   |
| Money                | None                                           | Booking is a spot, not a purchase. Payments would dominate the spec               |
| Week                 | Starts Sunday                                  | Matches the studio's week, and the reference calendar                             |
| Window               | 8 weeks from current Sunday                    | Fixed edge, week-aligned. See [Business rules](05-business-rules.md)              |
| Schedule interaction | One day at a time, month grid as a jump        | A stacked multi-day list hides today's classes under yesterday's header           |
| Class detail page    | None                                           | The card already holds the decision                                               |
| Full class           | Register is unavailable                        | No second action on the card                                                      |
| Cancel               | Until start                                    | Cancel is on the card, not a new screen                                           |
| Overlapping classes  | Allowed                                        | Blocking them punishes a legitimate "I will pick one later"                       |
| Profile gate         | Does not block booking                         | The core action should not wait on a phone number                                 |
| Password reset       | Included, even though it was not screenshotted | Without it, email accounts lock                                                   |
| Google linking       | Same email means same user                     | Two users with one email breaks reset and support                                 |
| Admin UI             | Not in this version                            | The user asked for the attendee product                                           |

## How classes get into the database

There is no manager screen. For this version, classes are inserted directly into the database, or by a one-off script run by someone with database access.

That is a real gap. It is accepted so the attendee product can be built without inventing an admin role, an admin login, and an admin schedule editor. Do not sneak an admin page into the same UI "just to enter a class". If class entry becomes painful, the next spec is an admin book, not a hidden route in this one.

Minimum fields a loaded class must have: `name`, `teacherName`, `startsAt`, `endsAt`, `capacity`, `active`.

## Open, and not to be guessed

| Question                                       | What not to do while it is open                      |
| ---------------------------------------------- | ---------------------------------------------------- |
| Studio display name beyond `MyStudio`          | Do not add a tagline, address, or cover photo        |
| Whether a booking email is wanted later        | Do not send one                                      |
| Whether Google users may set a password later  | Do not add a password field on Edit                  |
| Minimum age enforcement if birth date is empty | Leave birth date optional. Do not block booking      |
| Domain and production host                     | Do not hardcode a public URL except as configuration |

## Screenshot rule

Use the screenshots only for the screens in this spec: sign-in, home, class registration, and profile. Any other control in a screenshot is not a requirement. Do not build it and do not write it into the interface.
