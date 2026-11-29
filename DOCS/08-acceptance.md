# 08 · Acceptance

[Contents](README.md)

A story is done only if every box under it is true. These are the checks for the version, not a test-framework choice.

## Auth

- [ ] Guest opening `/` sees Landing, and a signed-in user opening `/` is on Home.
- [ ] Register creates one user, starts a session, and lands on the deep link or Home.
- [ ] Register with an existing email shows `An account with this email already exists.` and does not create a user.
- [ ] Login with a wrong password and login with an unknown email show the same sentence.
- [ ] The sixth failed login inside 15 minutes is refused, and the lock is enforced by the server.
- [ ] Forgot password shows the same success screen for an unknown email, a Google-only email, and a real email.
- [ ] A reset link works once, expires after one hour, and signs the user in.
- [ ] Continue with Google creates an account when the email is new.
- [ ] Continue with Google on an email that already has a password signs into that account and does not create a second user.
- [ ] Closing the Google chooser returns to the previous screen with no error.
- [ ] Log out ends the local session and `/home` redirects to login.

## Home

- [ ] With no bookings, Home shows the empty state and `See classes`.
- [ ] With bookings, the soonest class that has not ended is Next class, and the rest follow in order.
- [ ] A missing phone shows the strip, and the strip does not block Schedule.
- [ ] Cancel from Home asks first, then removes the card, then promotes the next booking.
- [ ] A class removed by the studio shows the acknowledgement once, then disappears after OK.

## Schedule

- [ ] The window is Sunday of the current week through the Saturday of the eighth week, in `Asia/Jerusalem`.
- [ ] Past days in the current week are visible and not selectable.
- [ ] Chevrons cannot leave the window.
- [ ] The date sheet shows only days inside the window, with Sunday in the first column.
- [ ] Selecting a day lists only that day's classes, soonest first.
- [ ] A day with no classes says `No classes on this day.`
- [ ] Register locks the button, then shows Registered and a decremented spot count.
- [ ] Two users registering the last spot: exactly one booking is created, the other sees Full.
- [ ] The same user cannot hold two active bookings for the same class.
- [ ] Register is unavailable when the class is full, started, or outside the window.
- [ ] Cancel is unavailable once the class has started.
- [ ] A guest deep link to `/schedule` returns there after login.

## Profile

- [ ] Profile shows every field, with `Not set` where empty.
- [ ] Email is visible and not editable.
- [ ] Edit save updates Profile.
- [ ] Back with dirty fields asks before discarding.
- [ ] A phone that is not an Israeli mobile cannot be saved.
- [ ] A birth date under 16 cannot be saved. An empty birth date can.
- [ ] Posting `email` to the update endpoint is rejected.

## Cross-cutting

- [ ] UI strings match [UI copy](10-ui-copy.md). The interface is English.
- [ ] `lang="en"` and `dir="ltr"`.
- [ ] A 401 on any private call returns the user to login.
- [ ] Spots left never render below 0.
- [ ] The signed-in app has three tabs: Home, Classes, Profile. No other tab or screen exists.
