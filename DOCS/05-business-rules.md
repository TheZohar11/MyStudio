# 05 · Business rules

[Contents](README.md)

These rules outrank every screen. If a screen contradicts this file, the screen is wrong.

The system clock is `Asia/Jerusalem`. "Today" and "now" are computed in that zone, not from the device clock. The UI copy stays English either way.

## Account

1. Email is the identifier. Case does not matter. Trim both ends.
2. One email, one account. A person cannot open a password account on an address already linked to Google, or the reverse.
3. Password: at least 8 characters. No special-character rule. No expiry.
4. A Google-only account has no password. In this version they cannot set one later. Forgot password for that email still shows the generic success screen and sends nothing. See [Password](screens/04-password-reset.md).
5. A session lasts until log out, or 30 days, whichever comes first. Refresh it quietly while the user is active.
6. Log out ends the session on this device only. There is no "log out everywhere".

## Profile

| Field         | Required to finish the profile | Rule                                                                          |
| ------------- | ------------------------------ | ----------------------------------------------------------------------------- |
| First name    | Yes                            | 1–40 characters, letters, spaces, hyphens, apostrophes                        |
| Last name     | Yes                            | Same as first name                                                            |
| Phone         | Yes                            | Israeli mobile, stored E.164, shown as `052-333-4417`                         |
| Email         | Always present                 | Comes from the account. Not edited on this screen                             |
| Date of birth | No                             | A past date. If filled, age must be at least 16. Empty does not block booking |
| Gender        | No                             | Woman, Man, Other, Prefer not to say. No default                              |

Display name is `first last`. If one part is missing, show the part that exists. If both are missing, show the email.

Finishing the profile does not gate booking. It only drives the strip on Home.

## Schedule window

This replaces the looser idea of "two months from today" or "November and December, whatever is on screen".

- The window opens on Sunday of the current week, even if that Sunday has passed.
- The window closes at the end of Saturday, eight weeks after that Sunday. The current week counts as week one.
- Days already past, inside the current week, stay visible on the strip so the week does not jump, but they cannot be selected.
- The user cannot page past the window. A month control does not reveal a month that is outside it.
- On Sunday morning the window moves forward by one week. A booked class disappears from Home when that class ends, not when the window moves.

Why eight weeks, not "two calendar months": a yoga week is the unit people plan in. A window that opens mid-week breaks the day strip. Two calendar months wobble between 59 and 62 days and make the edge unclear. Eight weeks is a fixed range, long enough to plan, short enough that search is unnecessary.

Worked example, system date Sunday 29 Nov 2026:

- Window opens Sunday 29 Nov 2026.
- Window closes Saturday 23 Jan 2027.
- November in the date sheet shows only the 29th and the 30th as selectable.
- December is fully inside the window.
- January shows the 1st through the 23rd. The 24th onward is not shown as selectable.

## What appears on the schedule

A class is listed only if all of these are true:

- Its end time has not passed.
- Its date is inside the window.
- It is marked active.

A class that has started but not ended is still listed, labeled Started, with Register unavailable. Joining mid-class is not allowed.

## Registering

Registration is allowed only if all of these are true. The check happens on the server at tap time, not only when the screen loaded:

1. The user has a session.
2. The class is active, has not started, and is inside the window.
3. The user has no active booking for that same class.
4. Active bookings are fewer than capacity.

A duplicate tap does not create a second row. It returns the existing booking.

Two people tapping the last spot: one gets it, the other gets "This class is full". There is no queue.

A successful registration holds the spot immediately. Email is not a condition. This version sends no booking email.

## Cancelling

- Cancel is allowed until the class start time.
- After the class has started, cancel is not available in the product.
- Cancel removes the active booking and returns the spot immediately.
- No fee, no cancel limit, no "late cancel" state. There is no payment to penalize.

## Capacity

- Capacity is an integer from 1 to 100, set with the class.
- Display is `spots left / capacity`, for example `6/12 spots left`.
- At zero: the word Full. Never show a negative number, even in a race.
- Do not list the names of people who registered.

## Overlap

A user may register for two classes that overlap in time. The studio did not ask for a block, and the product cannot know which class they meant to keep. The card does not warn.

## A class removed by the studio

If a class is deactivated after people have registered:

- It disappears from the schedule.
- On Home, if it was the next class, replace that card with "This class was cancelled by the studio" until the user dismisses it, then show the real next class.
- The booking is marked cancelled. There is no compensation screen, because there is no payment.

## Time constants

| Rule          | Value                                                             |
| ------------- | ----------------------------------------------------------------- |
| Time zone     | `Asia/Jerusalem`                                                  |
| Week starts   | Sunday                                                            |
| Window        | 8 weeks from the current Sunday                                   |
| Session       | 30 days                                                           |
| Reset link    | 1 hour, single use                                                |
| Failed logins | 5 failures in 15 minutes on the same email, then a 15-minute lock |
