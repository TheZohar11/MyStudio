# Register

[Contents](../README.md) · Route `/register` · Guest only

## Job

Create an email-and-password account with as few fields as a booking requires, then land the user where they can book.

## What this screen collects

Email, password, first name, last name. Phone is not here. Asking for phone before the person has seen a class is how sign-up gets abandoned. Phone is requested later, on the Home strip, and is not a gate.

Google registration does not use this form. See [Continue with Google](05-google.md).

## Layout, top to bottom

No bars. Back returns to Landing.

1. Title: `Create account`
2. First name
3. Last name
4. Email
5. Password, with show/hide, and helper `At least 8 characters.`
6. Primary button: `Create account`
7. Divider `or`
8. `Continue with Google`
9. Footer: `Already have an account?` link `Log in`

No confirm-password field. Show/hide is enough on a phone, and a second field is a common drop-off.

No terms checkbox in this version. If legal copy is required later, it is one line under the button, not a gate. It is out until it is written.

## Fields

| Field      | Rules                                                 | Error                                                                                                  |
| ---------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| First name | Required, 1–40, letters, spaces, hyphens, apostrophes | `Enter your first name.`                                                                               |
| Last name  | Same                                                  | `Enter your last name.`                                                                                |
| Email      | Required, email shape, not already used               | `Enter your email.` / `That email does not look right.` / `An account with this email already exists.` |
| Password   | Required, 8 or more                                   | `Use at least 8 characters.`                                                                           |

The "already exists" error may include a `Log in` link. This is the one case where we reveal that an email is registered, because the person is trying to create it. Log in does not reveal this.

## Behavior

| Action               | Result                                                                                                                            |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Valid submit         | Button reads `Creating account…`. On success, session starts and the user goes to the deep link or `/home`                        |
| Email already used   | Field error as above. Do not clear the form                                                                                       |
| Continue with Google | Google flow. If that Google email already has a password account, sign them into the existing account. Do not create a second one |
| Log in               | `/login`, carry the email if valid                                                                                                |
| Back                 | `/`                                                                                                                               |

A created account has `profileComplete = false` until phone is saved. First and last name are already set, so the Home strip asks only for the phone, unless they skip it and later clear a name.

## States

Same family as Log in: default, submitting, field errors, offline.

## Done when

- Account creation and sign-in are one step. There is no extra "check your email" wall in this version.
- Duplicate email never creates a second user.
- The user can reach Schedule in one more tap.
