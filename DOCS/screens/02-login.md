# Log in

[Contents](../README.md) · Route `/login` · Guest only

## Job

Let a returning user open their session with email and password, or with Google.

## Layout, top to bottom

No bars. A text Back control at the top left returns to Landing.

1. Title: `Log in`
2. Email field
3. Password field, with a show/hide control inside the field
4. Text link, right aligned under the password: `Forgot password`
5. Primary button: `Log in`
6. Divider `or`
7. Secondary full-width button: `Continue with Google`
8. Footer line: `New here?` and a link `Create account`

## Fields

| Field    | Rules                            | Error, shown under the field on submit                                      |
| -------- | -------------------------------- | --------------------------------------------------------------------------- |
| Email    | Required, must be an email shape | `Enter the email you registered with.` or `That email does not look right.` |
| Password | Required, sent as entered        | `Enter your password.`                                                      |

Do not validate password strength here. This is an existing password.

Show field errors only after the first submit, then live as the user edits.

## Behavior

| Action                   | Result                                                                                                                                  |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Submit with valid fields | Button locks, label `Logging in…`. On success, go to the saved deep link or `/home`                                                     |
| Wrong email or password  | Inline error above the button: `Email or password is wrong.` Do not say which one                                                       |
| Account is Google-only   | Same generic error. Do not reveal that the account has no password                                                                      |
| Locked after 5 failures  | `Too many attempts. Try again in 15 minutes.` Fields stay filled. Submit stays disabled until the lock ends or the user edits the email |
| Continue with Google     | [Continue with Google](05-google.md)                                                                                                    |
| Forgot password          | `/forgot-password`, and carry the typed email if it has a valid shape                                                                   |
| Create account           | `/register`, and carry the typed email                                                                                                  |
| Back                     | `/`                                                                                                                                     |

The password is never kept in the URL and never written to a log.

## States

| State      | What the user sees                                                       |
| ---------- | ------------------------------------------------------------------------ |
| Default    | Empty fields, unless an email was carried from another screen            |
| Submitting | Primary button disabled, other actions disabled                          |
| Error      | Form stays, values stay, password stays (hidden), error sentence appears |
| Offline    | `You are offline. Check your connection and try again.`                  |

## Done when

- A wrong password and an unknown email produce the same sentence.
- Five failures lock that email for 15 minutes, on the server, not only in the browser.
- Success lands on the deep link when there is one.
