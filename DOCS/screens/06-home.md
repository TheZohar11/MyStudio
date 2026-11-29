# Home

[Contents](../README.md) · Route `/home` · Signed in

## Job

Answer "when is my class" before the user scrolls, and offer a way to book if the answer is "you have none".

This is the signed-in front door. It is not a feed, not a studio profile, and not a membership card. The reference screenshot's cover photo, event list, and pass progress are out.

## Layout, top to bottom

Top bar: `MyStudio`. Bottom bar: Home is active.

1. Greeting line: `Hello, {first name}.` If there is no first name, `Hello.`
2. Profile strip, only if first name, last name, or phone is missing.
3. Section label: `Next class`
4. Either the next-class card, or the empty state.
5. Section label: `Also coming up` — only if there is at least one booking after the next class.
6. Those cards, soonest first. No grouping headers. No "load more". If they have many, the page scrolls.

## Profile strip

One line and one action: `Add your phone so the studio can reach you.` Button `Add`. Goes to Edit profile.

If more than the phone is missing, the line is `Finish your profile.` Same button.

The strip is not a modal and not a blocker. Dismiss is not offered. It disappears when the fields are saved.

## Next class card

The shared class card from [UI language](../04-ui-language.md), plus the date on its own line above the time, because Home is not already scoped to a day.

```
Sun 29 Nov
19:00                          Ashtanga
60 min · Tamar                 Registered
[ Cancel registration ]
```

"Next" means the booked class with the soonest end time still in the future. A class in progress is still the next class, labeled `Started`, and Cancel is hidden because cancel-after-start is not allowed.

## Empty state

No illustration required. Title `No upcoming classes`. Body `The schedule is open eight weeks ahead.` Primary button `See classes`, which goes to `/schedule`.

Do not show recommended classes and do not auto-pick one. Empty means empty.

## Cancel from Home

Tapping `Cancel registration` opens a confirm sheet, not a new page.

- Title: `Cancel this registration?`
- Body: `{class name}, {date} at {time}.`
- Primary in this sheet is not destructive-colored: the safe action is `Keep it`.
- The destructive text button is `Cancel registration`.

On confirm, the button locks with `Cancelling…`. On success, remove the card. The following booking becomes Next class, or the empty state appears. On failure, close nothing and show `Could not cancel. Try again.`

## Studio-cancelled class

If the next booking's class was deactivated, show a card with no time row:

- Title: `This class was cancelled by the studio`
- Body: `{class name}, {date} at {time}.`
- Button: `OK`

OK dismisses that notice for this booking and reveals the real next class. The booking is already cancelled on the server. This card is only an acknowledgement.

## Pull to refresh

Allowed. It reloads bookings and the profile-completion flag. No other gestures.

## States

| State                 | What the user sees                                                                    |
| --------------------- | ------------------------------------------------------------------------------------- |
| Loading               | Top bar, bottom bar, and `Loading…` in the content area                               |
| Loaded, with bookings | Greeting, optional strip, next card, optional list                                    |
| Loaded, none          | Greeting, optional strip, empty state                                                 |
| Load failed           | `Could not load your classes.` Button `Try again`                                     |
| Offline               | Same as load failed, sentence `You are offline. Check your connection and try again.` |

## Done when

- The next class is visible without scrolling on a 390 by 700 phone when the strip is hidden.
- Cancel on Home and cancel on Schedule hit the same endpoint and the same rules.
- A guest request to `/home` redirects to `/login?next=/home`.
