# Schedule

[Contents](../README.md) · Route `/schedule` · Signed in

## Job

Show the studio's classes inside a fixed window, and let the user register for one.

This screen replaces both reference screenshots: the class-list day view, and the month grid. They are one screen. The list is the product. The month grid is a jump tool, not a second mode the user has to understand.

## Window

Defined in [Business rules](../05-business-rules.md). Short version: Sunday of this week through Saturday eight weeks later, `Asia/Jerusalem`. The user cannot see or book outside it.

## Layout, top to bottom

Top bar: `MyStudio`. Bottom bar: Classes is active.

1. Title row: `Classes`, and on the right a text button `Dates`.
2. Week strip.
3. Selected-day heading.
4. Class list for that day, or that day's empty state.

No branch picker. No filter icon. No view toggle. The reference screenshot's location dropdown and filter button are out.

## Week strip

Seven days, Sunday on the left through Saturday on the right. English weekday abbreviations: `Sun Mon Tue Wed Thu Fri Sat`.

Each cell shows the abbreviation and the day number. The selected day is filled. Today, if it is not selected, is underlined. Past days in the current week are visible and not selectable.

Under the strip, one line of context: `29 Nov – 23 Jan`, the window edges, so the limit is visible before anyone hits it.

Chevrons sit at the two ends of the strip.

- Right chevron moves to the next week inside the window.
- Left chevron moves to the previous week inside the window.
- A chevron that would leave the window is disabled, not hidden.
- Changing week selects the same weekday in the new week. If that day is in the past, select the first selectable day of that week instead. If the user was on Sunday 29 Nov and moves forward, they land on Sunday 6 Dec.

Do not infinite-scroll weeks. The chevron is the only week change, apart from the date sheet.

## Selected-day heading

`Sunday 29 Nov`. Not a separate "day section header" repeated down the page, because the list is already one day. This is the correction to the reference list, which stacked many days in one scroll. One day at a time is easier to book from, and the strip already answers "what about tomorrow".

## Date sheet

`Dates` opens a sheet from the bottom.

- Title: `Pick a date`
- Close control, top right of the sheet.
- Months stacked vertically, only months that intersect the window. For a window of 29 Nov 2026–23 Jan 2027 that is November, December, January.
- Weekday header row: `Sun Mon Tue Wed Thu Fri Sat`, Sunday on the left.
- Days outside the window are omitted, not drawn as disabled ghosts. A leading gap keeps Sunday in the first column.
- The selected day is filled. Today is outlined if it is not selected.
- Tapping a day closes the sheet, moves the week strip to that week, and selects that day.
- A `Back to today` text button sits at the bottom. It selects today if today is inside the window, which it always is while the window includes the current week. If the user is already on today, the button is disabled.

No month chevrons. The window is at most three months. Scrolling the sheet is enough. Chevrons invite people to hunt for a month that does not exist.

## Class list

Cards use the shared class card. Sort by start time, ascending. If two classes start together, sort by name.

```
16:30                          Bar
60 min · Elyas                 8/10 spots left
[ Register ]
```

A card the user is already booked into shows `Registered` and `Cancel registration`.

A full card shows `Full` and a disabled `Register`.

A started card shows `Started` and a disabled `Register`. If they are booked into it, it shows `Registered` and no cancel button.

## Empty day

`No classes on this day.` No button. The strip is the way out. Do not suggest another day automatically.

## Register

Tap `Register`. The button becomes `Registering…` and ignores further taps.

| Result                                 | UI                                                                               |
| -------------------------------------- | -------------------------------------------------------------------------------- |
| Success                                | Card flips to Registered without reloading the whole page. Spot count decrements |
| Full, lost the race                    | Card flips to Full. Inline note: `This class just filled.`                       |
| Class started while the sheet was open | Card flips to Started. Note: `This class has started.`                           |
| Already booked (double submit)         | Treat as success. Show Registered                                                |
| Other failure                          | Button returns to `Register`. Note: `Could not register. Try again.`             |

Cancel uses the same confirm sheet as Home. See [Home](06-home.md).

There is no class-detail page and no "register with a pass" choice. One button, one meaning.

## Loading

First load fetches every active class inside the window. The list then filters on the device when the day changes, so changing day does not flash a loader. If that payload fails, the content area shows `Could not load classes.` and `Try again`. The strip can still render, because the days do not depend on the payload.

Pull to refresh reloads the window.

## States

| State            | What the user sees                        |
| ---------------- | ----------------------------------------- |
| Loading          | Strip can render, list says `Loading…`    |
| Day with classes | Cards                                     |
| Day with none    | `No classes on this day.`                 |
| Failed           | `Could not load classes.` and `Try again` |
| Registering      | That card's button locked                 |
| Guest            | Redirect to `/login?next=/schedule`       |

## Done when

- A user can register for a class on a day other than today without opening a second mode by accident. `Dates` is optional.
- No date outside the window can be selected.
- Capacity changes only after the server confirms.
- The same class cannot be booked twice by the same user.
