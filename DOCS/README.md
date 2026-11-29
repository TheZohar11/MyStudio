# MyStudio — Product spec

Version 1.0 · 29 November 2026

English only. Six screens. If it is not listed below, it is not in the product.

## The six screens

| Screen              | Route                 | Spec                                                              |
| ------------------- | --------------------- | ----------------------------------------------------------------- |
| Landing             | `/`                   | [Landing](screens/01-landing.md)                                  |
| Log in and register | `/login`, `/register` | [Log in](screens/02-login.md), [Register](screens/03-register.md) |
| Home                | `/home`               | [Home](screens/06-home.md)                                        |
| Class registration  | `/schedule`           | [Schedule](screens/07-schedule.md)                                |
| Profile             | `/profile`            | [Profile](screens/08-profile.md)                                  |
| Edit profile        | `/profile/edit`       | [Edit profile](screens/09-edit-profile.md)                        |

Log in includes Continue with Google and password reset. Those are steps inside sign-in, not extra product areas.

- [Continue with Google](screens/05-google.md)
- [Password reset](screens/04-password-reset.md)

## Shared rules

| Doc                                                        | What it locks                              |
| ---------------------------------------------------------- | ------------------------------------------ |
| [Vision and scope](01-vision-and-scope.md)                 | What the product is                        |
| [Users and journeys](02-users-and-journeys.md)             | How someone moves through the six screens  |
| [Information architecture](03-information-architecture.md) | Routes and the 3-item tab bar              |
| [UI language](04-ui-language.md)                           | Layout, the class card, English copy rules |
| [Business rules](05-business-rules.md)                     | Window, capacity, cancel                   |
| [Data and API](06-data-and-api.md)                         | Server contract                            |
| [States and accessibility](07-states-errors-a11y.md)       | Loading, errors, forms                     |
| [Acceptance](08-acceptance.md)                             | Done checklist                             |
| [Decisions](09-decisions.md)                               | Choices already made                       |
| [UI copy](10-ui-copy.md)                                   | Every string                               |

## Locked

- One studio. English, left to right. No language switch.
- Time zone `Asia/Jerusalem`. Week starts Sunday.
- Schedule window: Sunday of this week, eight weeks forward.
- A guest can open Landing, Log in, and Register only.
- Cancel sits on the class card. It is not its own screen.
