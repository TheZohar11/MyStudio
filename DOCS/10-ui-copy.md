# 10 · UI copy

[Contents](README.md)

Every user-facing string in this version. Implement from this list. If a string is missing, add it here before adding it to the interface.

Buttons use sentence case. Titles use sentence case. No exclamation marks.

## Chrome

| Id              | String                                                |
| --------------- | ----------------------------------------------------- |
| product.name    | MyStudio                                              |
| nav.home        | Home                                                  |
| nav.classes     | Classes                                               |
| nav.profile     | Profile                                               |
| nav.back        | Back                                                  |
| action.tryAgain | Try again                                             |
| action.ok       | OK                                                    |
| state.loading   | Loading…                                              |
| state.offline   | You are offline. Check your connection and try again. |
| state.notSet    | Not set                                               |

## Landing

| Id                  | String                                     |
| ------------------- | ------------------------------------------ |
| landing.headline    | Book a spot in a yoga class.               |
| landing.create      | Create account                             |
| landing.login       | Log in                                     |
| landing.or          | or                                         |
| landing.google      | Continue with Google                       |
| landing.googleBusy  | Opening Google…                            |
| landing.googleError | Could not continue with Google. Try again. |

## Log in

| Id                          | String                                      |
| --------------------------- | ------------------------------------------- |
| login.title                 | Log in                                      |
| login.email                 | Email                                       |
| login.password              | Password                                    |
| login.forgot                | Forgot password                             |
| login.submit                | Log in                                      |
| login.submitting            | Logging in…                                 |
| login.footer                | New here?                                   |
| login.create                | Create account                              |
| login.error.emailMissing    | Enter the email you registered with.        |
| login.error.emailShape      | That email does not look right.             |
| login.error.passwordMissing | Enter your password.                        |
| login.error.credentials     | Email or password is wrong.                 |
| login.error.locked          | Too many attempts. Try again in 15 minutes. |
| password.show               | Show password                               |
| password.hide               | Hide password                               |

## Register

| Id                          | String                                     |
| --------------------------- | ------------------------------------------ |
| register.title              | Create account                             |
| register.firstName          | First name                                 |
| register.lastName           | Last name                                  |
| register.email              | Email                                      |
| register.password           | Password                                   |
| register.passwordHint       | At least 8 characters.                     |
| register.submit             | Create account                             |
| register.submitting         | Creating account…                          |
| register.footer             | Already have an account?                   |
| register.login              | Log in                                     |
| register.error.firstName    | Enter your first name.                     |
| register.error.lastName     | Enter your last name.                      |
| register.error.emailMissing | Enter your email.                          |
| register.error.emailShape   | That email does not look right.            |
| register.error.emailTaken   | An account with this email already exists. |
| register.error.password     | Use at least 8 characters.                 |

## Password reset

| Id                  | String                                                                                        |
| ------------------- | --------------------------------------------------------------------------------------------- |
| forgot.title        | Reset your password                                                                           |
| forgot.body         | We will email you a link if an account exists for this address.                               |
| forgot.submit       | Send link                                                                                     |
| forgot.successTitle | Check your email                                                                              |
| forgot.successBody  | If an account exists for that address, a reset link is on its way. The link works for 1 hour. |
| forgot.back         | Back to log in                                                                                |
| reset.title         | Choose a new password                                                                         |
| reset.submit        | Save password                                                                                 |
| reset.saving        | Saving…                                                                                       |
| reset.expiredTitle  | This link has expired                                                                         |
| reset.expiredBody   | Request a new one.                                                                            |
| email.subject       | Reset your MyStudio password                                                                  |
| email.body          | Use the link below to choose a new password. If you did not ask for this, ignore this email.  |

## Home

| Id                   | String                                      |
| -------------------- | ------------------------------------------- |
| home.hello           | Hello, {firstName}.                         |
| home.helloFallback   | Hello.                                      |
| home.stripPhone      | Add your phone so the studio can reach you. |
| home.stripProfile    | Finish your profile.                        |
| home.stripAction     | Add                                         |
| home.next            | Next class                                  |
| home.more            | Also coming up                              |
| home.emptyTitle      | No upcoming classes                         |
| home.emptyBody       | The schedule is open eight weeks ahead.     |
| home.emptyAction     | See classes                                 |
| home.loadError       | Could not load your classes.                |
| home.studioCancelled | This class was cancelled by the studio      |
| home.started         | Started                                     |

## Schedule

| Id                     | String                         |
| ---------------------- | ------------------------------ |
| schedule.title         | Classes                        |
| schedule.dates         | Dates                          |
| schedule.window        | {from} – {to}                  |
| schedule.emptyDay      | No classes on this day.        |
| schedule.loadError     | Could not load classes.        |
| schedule.register      | Register                       |
| schedule.registering   | Registering…                   |
| schedule.registered    | Registered                     |
| schedule.spots         | {left}/{capacity} spots left   |
| schedule.full          | Full                           |
| schedule.justFilled    | This class just filled.        |
| schedule.justStarted   | This class has started.        |
| schedule.registerError | Could not register. Try again. |
| schedule.pickDate      | Pick a date                    |
| schedule.backToToday   | Back to today                  |
| schedule.duration      | {minutes} min                  |

Weekday abbreviations: `Sun` `Mon` `Tue` `Wed` `Thu` `Fri` `Sat`.

Weekday names: `Sunday` `Monday` `Tuesday` `Wednesday` `Thursday` `Friday` `Saturday`.

Date format on a card and heading: `Sun 29 Nov`, `Sunday 29 Nov`. Window edges: `29 Nov` and `23 Jan`.

## Cancel sheet

| Id             | String                       |
| -------------- | ---------------------------- |
| cancel.title   | Cancel this registration?    |
| cancel.body    | {name}, {date} at {time}.    |
| cancel.keep    | Keep it                      |
| cancel.confirm | Cancel registration          |
| cancel.working | Cancelling…                  |
| cancel.error   | Could not cancel. Try again. |

## Profile

| Id                | String                                      |
| ----------------- | ------------------------------------------- |
| profile.joined    | Joined {date}                               |
| profile.section   | Personal details                            |
| profile.firstName | First name                                  |
| profile.lastName  | Last name                                   |
| profile.phone     | Phone                                       |
| profile.email     | Email                                       |
| profile.birthDate | Date of birth                               |
| profile.gender    | Gender                                      |
| profile.edit      | Edit profile                                |
| profile.logout    | Log out                                     |
| profile.loadError | Could not load your profile.                |
| logout.title      | Log out?                                    |
| logout.body       | You can log in again with the same account. |
| logout.stay       | Stay                                        |
| logout.confirm    | Log out                                     |
| logout.error      | Could not log out. Try again.               |

Gender values, display only: `Woman` `Man` `Other` `Prefer not to say`. The stored values stay `woman` `man` `other` `unspecified`.

## Edit profile

| Id               | String                           |
| ---------------- | -------------------------------- |
| edit.title       | Edit profile                     |
| edit.emailHint   | Email cannot be changed.         |
| edit.save        | Save                             |
| edit.saving      | Saving…                          |
| edit.error.name  | Enter a name using letters only. |
| edit.error.phone | Enter a valid mobile number.     |
| edit.error.age   | You must be at least 16.         |
| edit.error.save  | Could not save. Try again.       |
| discard.title    | Discard changes?                 |
| discard.keep     | Keep editing                     |
| discard.confirm  | Discard                          |

## Copy rule

If a string is not in this file, it is not in the product. Do not add labels for features that are not in the six screens.
