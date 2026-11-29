# Continue with Google

[Contents](../README.md) · Start `/auth/google` · Return `/auth/google/callback`

## Job

Create an account or open a session without a password, using Google. This is not a separate product screen. It is a flow reached from Landing, Log in, and Register.

## What the user sees

1. They tap `Continue with Google`.
2. The button locks and reads `Opening Google…`.
3. Google's own account chooser opens. We do not restyle it and we do not embed it in a way that hides the Google URL.
4. On return, the app shows `Loading…` until the session exists, then routes them on.
5. If they close Google's chooser, they return to the screen they started from, with no error.

## Account rules

| Google email                         | Result                                                                                                      |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| No MyStudio account                  | Create one. Store the Google subject id and the email. Sign them in                                         |
| Password account with the same email | Sign into that account and link the Google subject id. Do not create a second user. Do not ask them to pick |
| Already linked                       | Sign in                                                                                                     |

Names: if Google returns a given name and family name, save them. If not, leave them empty and let the Home strip ask. Never invent a name from the email prefix.

Phone is never collected from Google. The strip asks for it.

Email on a Google-linked account cannot be edited in this version. It is the identifier.

## Session

Same 30-day session as a password login. Log out does not revoke Google; it only ends the MyStudio session. Next time, Continue with Google may skip the chooser if Google still has a session. That is Google's behavior. Do not fight it.

## Failures

| Case                                                | Screen                                                                 |
| --------------------------------------------------- | ---------------------------------------------------------------------- |
| User closes the chooser                             | Silent return                                                          |
| Google returns an error, or the callback is invalid | Back on the start screen: `Could not continue with Google. Try again.` |
| Email missing from the Google profile               | Same error. Do not create an account with no email                     |
| Network drop on return                              | `You are offline. Check your connection and try again.`                |

## Security

- Use the authorization-code flow with a server-side token exchange. Do not accept an ID token minted in the browser as the only proof.
- State parameter required, checked on return, single use.
- Request email and profile, and nothing else.
- Store the Google subject id, not a Google refresh token. This product does not call Google later.

## Done when

- The same email cannot exist as two users.
- Closing the chooser does not show an error.
- A brand-new Google user reaches Home, and the completion strip appears only for fields that are actually empty.
