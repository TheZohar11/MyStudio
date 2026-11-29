# Forgot password and reset password

[Contents](../README.md) · `/forgot-password` · `/reset-password?token=`

## Why these screens exist

They were not in the screenshots. They are required anyway. An email-and-password account without a reset path is a locked account.

Google-only accounts do not have a password. They recover by using Continue with Google. This flow must not reveal which kind of account an email is.

## Forgot password

Guest only. Back returns to Log in.

1. Title: `Reset your password`
2. One line: `We will email you a link if an account exists for this address.`
3. Email field
4. Primary button: `Send link`

| Action              | Result                                                                                                                                               |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Valid submit        | Always replace the form with the success state. Same response time whether the email exists, is Google-only, or is unknown                           |
| Success state       | Title `Check your email`. Body `If an account exists for that address, a reset link is on its way. The link works for 1 hour.` Link `Back to log in` |
| Invalid email shape | `That email does not look right.`                                                                                                                    |

Send the email only when a password account exists. The screen does not change based on that.

The email subject is `Reset your MyStudio password`. The body contains one link and the sentence `If you did not ask for this, ignore this email.` No other account details.

## Reset password

Opened only from the email link.

1. Title: `Choose a new password`
2. Password field, show/hide, helper `At least 8 characters.`
3. Primary button: `Save password`

| State                           | What the user sees                                                                           |
| ------------------------------- | -------------------------------------------------------------------------------------------- |
| Valid token                     | The form                                                                                     |
| Missing, used, or expired token | Title `This link has expired`. Body `Request a new one.` Link to `/forgot-password`. No form |
| Success                         | Session starts. Go to `/home`. No extra confirmation screen                                  |

Saving the password invalidates that token and any other unused reset token for the account. It also clears the login lock on that email.

## Rules

- Token is random, at least 128 bits, stored only as a hash.
- Single use. Lifetime one hour.
- Rate-limit send: 3 requests per email per hour. The screen still shows success.
- Never put the token in a log or in a referrer-bearing asset.

## Done when

- Unknown, Google-only, and real emails are indistinguishable on the forgot screen, including timing.
- An expired link cannot set a password.
- Success signs the user in.
