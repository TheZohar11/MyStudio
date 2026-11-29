# Profile

[Contents](../README.md) · Route `/profile` · Signed in

## Job

Show the account, and offer exactly two account actions: edit, and log out.

Show the name, the join date, and the personal details, then Edit profile. Log out sits at the bottom. There is no photo upload and no language field.

## Layout, top to bottom

Top bar: `MyStudio`. Bottom bar: Profile is active.

1. Avatar placeholder. A neutral person glyph. Not a photo, not initials, not editable.
2. Display name, large. Rules in [Business rules](../05-business-rules.md).
3. Joined line: `Joined {D MMM YYYY}`, for example `Joined 18 Aug 2026`.
4. Section label: `Personal details`
5. Rows, in this order, each with a label and a value:

| Label         | Value if empty                  |
| ------------- | ------------------------------- |
| First name    | `Not set`                       |
| Last name     | `Not set`                       |
| Phone         | `Not set`                       |
| Email         | Always a value. Never `Not set` |
| Date of birth | `Not set`                       |
| Gender        | `Not set`                       |

6. Primary button: `Edit profile`
7. Text button, separated by space so it is not mis-tapped: `Log out`

Empty optional fields stay visible. Hiding them makes Edit feel like it invented fields.

Email is shown in full. Do not truncate it with an ellipsis if a wrap is possible.

## Log out

Tapping `Log out` opens a confirm sheet.

- Title: `Log out?`
- Body: `You can log in again with the same account.`
- Safe button: `Stay`
- Destructive text button: `Log out`

On confirm, end the session, then go to `/`. If the request fails, stay on Profile and show `Could not log out. Try again.` Do not clear the local session before the server accepts, or a stolen device keeps a token the user thinks is dead. If the server is unreachable, still clear the local session after the error is shown and a second tap — no. Simpler rule: one tap confirms, the client deletes the local session either way, and also asks the server to revoke. A failed revoke is logged. The user is on Landing. A leftover server session expires in 30 days and is idle. That is acceptable for this version; there is no "log out everywhere".

## States

| State   | What the user sees                             |
| ------- | ---------------------------------------------- |
| Loading | `Loading…`                                     |
| Ready   | The layout                                     |
| Failed  | `Could not load your profile.` and `Try again` |
| Guest   | Redirect to `/login?next=/profile`             |

## Done when

- Every field on Edit is visible here, including empty ones.
- Log out always ends the local session.
- Nothing on this screen edits a value in place. Editing is the next screen.
