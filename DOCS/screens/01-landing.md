# Landing

[Contents](../README.md) · Route `/` · Guest only

## Job

Tell a new visitor what the site is, and give them two ways in: log in, or create an account.

## Who lands here

A guest who opens the root URL. A signed-in user never sees this screen; they are sent to Home.

## Layout, top to bottom

No bars.

1. Product name: `MyStudio`
2. One sentence: `Book a spot in a yoga class.`
3. Primary button: `Create account`
4. Secondary button: `Log in`
5. Text button, under a short divider labeled `or`: `Continue with Google`

Nothing else. No cover photo, no class list, no studio address, no pricing. A guest cannot browse classes. If the marketing later needs a photo, it is a static image with no information on it, and it does not push the buttons below the first screen of a 390-wide phone.

## Behavior

| Action               | Result                                                            |
| -------------------- | ----------------------------------------------------------------- |
| Create account       | `/register`                                                       |
| Log in               | `/login`                                                          |
| Continue with Google | Start the Google flow in [Continue with Google](05-google.md)     |
| Already signed in    | Redirect to `/home`, or to the deep link they were trying to open |

## States

| State                       | What the user sees                                                                                     |
| --------------------------- | ------------------------------------------------------------------------------------------------------ |
| Default                     | The layout above                                                                                       |
| Google in progress          | All three buttons disabled. Google button reads `Opening Google…`                                      |
| Google failed               | Buttons return. Inline error under the Google button: `Could not continue with Google. Try again.`     |
| Session check still running | A single line, `Loading…`, instead of the buttons, so a signed-in user does not flash the landing page |

## Done when

- A signed-in visit to `/` never paints this screen.
- All three entries are visible without scrolling on a 390 by 700 phone.
- No link from this screen reaches `/schedule` without a session.
