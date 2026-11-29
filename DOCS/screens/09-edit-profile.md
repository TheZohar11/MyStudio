# Edit profile

[Contents](../README.md) · Route `/profile/edit` · Signed in

## Job

Change personal details and save them in one action.

## Layout

No bottom bar. Top bar: Back on the left, title `Edit profile`.

Fields, top to bottom, labels above inputs:

1. First name
2. Last name
3. Phone
4. Email, read-only, with helper `Email cannot be changed.`
5. Date of birth
6. Gender

Primary button pinned to the bottom: `Save`. Disabled until something changed and the form is valid.

Date of birth opens the native date control. Gender is a native select with a blank first option meaning unset, labeled `Not set`.

## Fields

Same rules as [Business rules](../05-business-rules.md).

| Field                 | On this form                                                                                                                                                                           |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| First name, last name | Required to save if the user clears them. They may arrive empty for a Google account. Saving with either one empty is allowed, and the Home strip stays. Saving does not require phone |
| Phone                 | Optional on save. If filled, must be a valid Israeli mobile. Display mask `052-333-4417`. Store E.164                                                                                  |
| Email                 | Not an input                                                                                                                                                                           |
| Date of birth         | Optional. If set, must be a real past date and age at least 16                                                                                                                         |
| Gender                | Optional. Clearing returns it to unset                                                                                                                                                 |

Phone errors: `Enter a valid mobile number.` Date error: `You must be at least 16.` Name error: `Enter a name using letters only.`

The form may be saved with phone empty. Completeness is not validity.

## Behavior

| Action                  | Result                                                                                                                                     |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Save, valid, changed    | Button reads `Saving…`. On success, go to `/profile`. Profile shows the new values. No toast required; the new values are the confirmation |
| Save, invalid           | Focus the first invalid field. Do not leave the page                                                                                       |
| Back, nothing changed   | `/profile`                                                                                                                                 |
| Back, something changed | Sheet: `Discard changes?` Buttons `Keep editing` and `Discard`                                                                             |
| Email tap               | Nothing. The helper is the explanation                                                                                                     |

Do not save on field blur. One save, one request.

## States

| State       | What the user sees                                                 |
| ----------- | ------------------------------------------------------------------ |
| Loading     | `Loading…`, no fields, so a user cannot save blanks over real data |
| Ready       | Fields filled from the server                                      |
| Saving      | All fields disabled                                                |
| Save failed | Stay on the form, values kept, `Could not save. Try again.`        |
| Guest       | Redirect to `/login?next=/profile/edit`                            |

## Done when

- Email cannot be changed from the UI or by posting a new email to the update endpoint.
- Unsaved changes cannot be lost by the Back control without a confirm.
- A successful save is visible on Profile immediately.
