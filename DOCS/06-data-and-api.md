# 06 · Data and API

[Contents](README.md)

This is the contract the UI is written against. Names are stable. If a handler needs a different shape, change this file first.

Base path `/api`. JSON only. Times are ISO-8601 with a zone offset. The server interprets "now" in `Asia/Jerusalem`.

Auth is an HTTP-only session cookie, `SameSite=Lax`, `Secure` in production. The browser client does not read the token. A 401 on any private route means "redirect to log in".

## Collections

### User

| Field             | Type           | Notes                                                                                                             |
| ----------------- | -------------- | ----------------------------------------------------------------------------------------------------------------- |
| `_id`             | ObjectId       |                                                                                                                   |
| `email`           | string         | Lowercased, unique                                                                                                |
| `passwordHash`    | string or null | Null for Google-only                                                                                              |
| `googleSubject`   | string or null | Unique when present                                                                                               |
| `firstName`       | string         | Default `""`                                                                                                      |
| `lastName`        | string         | Default `""`                                                                                                      |
| `phone`           | string or null | E.164, for example `+972523334417`                                                                                |
| `birthDate`       | string or null | `YYYY-MM-DD`                                                                                                      |
| `gender`          | string or null | `woman` `man` `other` `unspecified`                                                                               |
| `createdAt`       | date           |                                                                                                                   |
| `profileComplete` | boolean        | True only when first name, last name, and phone are all non-empty. Computed on write, not trusted from the client |

### Class

Loaded outside this UI. The public API never writes it.

| Field         | Type     | Notes                                                  |
| ------------- | -------- | ------------------------------------------------------ |
| `_id`         | ObjectId |                                                        |
| `name`        | string   |                                                        |
| `teacherName` | string   |                                                        |
| `startsAt`    | date     |                                                        |
| `endsAt`      | date     | Must be after `startsAt`                               |
| `capacity`    | int      | 1–100                                                  |
| `active`      | boolean  | False hides it and cancels the meaning of its bookings |

### Booking

| Field          | Type           | Notes                     |
| -------------- | -------------- | ------------------------- |
| `_id`          | ObjectId       |                           |
| `userId`       | ObjectId       |                           |
| `classId`      | ObjectId       |                           |
| `status`       | string         | `active` or `cancelled`   |
| `createdAt`    | date           |                           |
| `cancelledAt`  | date or null   |                           |
| `cancelReason` | string or null | `user` or `class_removed` |

Unique partial index: one `active` booking per (`userId`, `classId`).

### PasswordReset

| Field       | Type         | Notes    |
| ----------- | ------------ | -------- |
| `userId`    | ObjectId     |          |
| `tokenHash` | string       |          |
| `expiresAt` | date         | One hour |
| `usedAt`    | date or null |          |

### LoginLock

Count failures per email. Not a collection requirement; a counter with a 15-minute window is enough. Five failures, then refuse for 15 minutes.

## Auth endpoints

| Method | Path                    | Who       | Body                                      | Success                        |
| ------ | ----------------------- | --------- | ----------------------------------------- | ------------------------------ |
| POST   | `/auth/register`        | Guest     | `firstName` `lastName` `email` `password` | 201, sets cookie, returns user |
| POST   | `/auth/login`           | Guest     | `email` `password`                        | 200, sets cookie, returns user |
| POST   | `/auth/logout`          | Signed in | empty                                     | 204, clears cookie             |
| GET    | `/auth/google`          | Guest     |                                           | 302 to Google                  |
| GET    | `/auth/google/callback` | Guest     | query `code` `state`                      | 302 to the app, cookie set     |
| POST   | `/auth/forgot-password` | Guest     | `email`                                   | 204 always                     |
| POST   | `/auth/reset-password`  | Guest     | `token` `password`                        | 200, sets cookie, returns user |
| GET    | `/auth/me`              | Signed in |                                           | 200 user, or 401               |

### User response

The client never receives `passwordHash`, `googleSubject`, or reset tokens.

```json
{
  "id": "6740",
  "email": "ada@example.com",
  "firstName": "Ada",
  "lastName": "Lovelace",
  "phone": "+972523334417",
  "birthDate": null,
  "gender": null,
  "createdAt": "2026-08-18T09:00:00+03:00",
  "profileComplete": true
}
```

### Auth errors

| Status | Code                  | When                                                                       |
| ------ | --------------------- | -------------------------------------------------------------------------- |
| 400    | `validation_error`    | Shape is wrong. `fields` lists each field                                  |
| 401    | `invalid_credentials` | Login failed. Same code for unknown email, wrong password, and Google-only |
| 409    | `email_taken`         | Register, email exists                                                     |
| 429    | `locked`              | Login lock. `retryAt` included                                             |
| 400    | `reset_invalid`       | Reset token missing, used, or expired                                      |

```json
{
  "error": {
    "code": "invalid_credentials",
    "message": "Email or password is wrong."
  }
}
```

Messages in this file are the English UI sentences. The client may map `code` to [UI copy](10-ui-copy.md) instead of printing `message`. Codes are the contract. Messages are a convenience.

## Profile

| Method | Path  | Body                                                       | Success  |
| ------ | ----- | ---------------------------------------------------------- | -------- |
| GET    | `/me` |                                                            | 200 user |
| PATCH  | `/me` | any of `firstName` `lastName` `phone` `birthDate` `gender` | 200 user |

Unknown fields are ignored, except `email`, `password`, and `role` if sent: those return 400 `forbidden_field`. The client must not send them. Rejecting them keeps a buggy client from looking like it edited the email.

Phone in the request may be the display form or E.164. The server normalizes. Invalid phone is 400 `validation_error`.

## Schedule

| Method | Path        | Success                                                              |
| ------ | ----------- | -------------------------------------------------------------------- |
| GET    | `/schedule` | 200, every active class in the current window, plus the window edges |

Query parameters are not accepted in this version. The window is a server rule, not a client choice. A client-supplied range would let the UI drift from the rule.

```json
{
  "window": {
    "from": "2026-11-29",
    "to": "2027-01-23",
    "timeZone": "Asia/Jerusalem"
  },
  "classes": [
    {
      "id": "c1",
      "name": "Ashtanga",
      "teacherName": "Tamar",
      "startsAt": "2026-11-29T19:00:00+02:00",
      "endsAt": "2026-11-29T20:00:00+02:00",
      "capacity": 12,
      "spotsLeft": 6,
      "viewerBooking": null
    }
  ]
}
```

`viewerBooking` is `null`, or `{ "id": "b1", "status": "active" }`. The client does not compute spots. `spotsLeft` is `capacity` minus active bookings, floored at 0.

Classes the viewer booked that were then deactivated are not in `classes`. They arrive on Home.

## Bookings

| Method | Path                    | Success                                                                                                        |
| ------ | ----------------------- | -------------------------------------------------------------------------------------------------------------- |
| GET    | `/bookings`             | 200, the viewer's upcoming active bookings, soonest end first, plus studio-cancelled notices not yet dismissed |
| POST   | `/bookings`             | Body `{ "classId" }`. 201 booking, or 200 if they already had one                                              |
| POST   | `/bookings/:id/cancel`  | 200 booking, status `cancelled`                                                                                |
| POST   | `/bookings/:id/dismiss` | 204. Only for a studio-cancelled notice                                                                        |

### Booking response

```json
{
  "id": "b1",
  "status": "active",
  "class": {
    "id": "c1",
    "name": "Ashtanga",
    "teacherName": "Tamar",
    "startsAt": "2026-11-29T19:00:00+02:00",
    "endsAt": "2026-11-29T20:00:00+02:00"
  }
}
```

A studio-cancelled notice is the same shape with `status: "cancelled"` and `cancelReason: "class_removed"`.

### Booking errors

| Status | Code                | When                                     |
| ------ | ------------------- | ---------------------------------------- |
| 404    | `class_not_found`   | Missing, inactive, or outside the window |
| 409    | `class_full`        | Lost the race                            |
| 409    | `class_started`     | `startsAt` is not in the future          |
| 409    | `cancel_closed`     | Cancel after start                       |
| 404    | `booking_not_found` | Not theirs, or not active, on cancel     |

Capacity check and insert happen in one transaction, or with a conditional update that cannot oversell. A unique index is not enough on its own to protect capacity. It is enough to protect double booking.

## Status codes the client must handle

| Code            | Client                                                               |
| --------------- | -------------------------------------------------------------------- |
| 401             | Drop local state, go to `/login` with `next`                         |
| 400             | Show field errors                                                    |
| 409             | Apply the card state described on [Schedule](screens/07-schedule.md) |
| 429             | Show the lock sentence                                               |
| 500 and network | The screen's generic try-again sentence                              |

## What this API will not grow in this version

No routes beyond auth, profile, schedule, and bookings.
