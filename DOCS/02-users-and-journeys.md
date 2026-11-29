# 02 · Users and journeys

[Contents](README.md)

## The user

One person. There are no roles in the interface.

|          |                                                                                        |
| -------- | -------------------------------------------------------------------------------------- |
| Device   | A phone, almost always. The browser opens in portrait                                  |
| Language | English, left to right                                                                 |
| Context  | Wants a spot in tonight's class, or wants to check what they are booked into this week |
| Patience | Low. If the schedule is not clear in two seconds, they leave                           |

There is no manager screen and no teacher screen. The teacher is a name on the class card, not a user of this product.

## Account states

| State                         | What they can do                                                                                     |
| ----------------------------- | ---------------------------------------------------------------------------------------------------- |
| Guest                         | Landing, log in, register, forgot password                                                           |
| Signed in, profile incomplete | Every signed-in screen. Home shows a completion strip until first name, last name, and phone are set |
| Signed in, profile complete   | Everything, with no completion strip                                                                 |

An incomplete profile does not block booking. The only hard gates are: a session, and a free spot.

## Journey 1 · New user books a class

1. Opens the link. Sees Landing.
2. Chooses Create account, or Continue with Google.
3. Lands on Home. Home is empty, with a button to the schedule.
4. Opens the schedule. Sees today, and today's classes.
5. Picks a class and taps Register.
6. The card confirms the booking. Back on Home, that class is the next class.

If they used Google and first name, last name, or phone is missing, Home shows "Finish your profile". That does not stop the booking.

## Journey 2 · Returning user checks their class

1. Opens the site. If the session is still valid, they land on Home.
2. They see the next class: date, time, name, teacher.
3. If they need to cancel, they cancel from that card. They do not have to open the schedule.

## Journey 3 · Booking a different day

1. From Home, they open Classes.
2. They move along the week strip, or open the month sheet and jump to a date inside the window.
3. They select a day. The list becomes that day's classes.
4. They register. The card switches to Registered, with Cancel registration.

## Journey 4 · Class is full

1. The card says Full. Register is unavailable.
2. Register is unavailable. There is no second action.
3. They pick another class, or another day.

## Journey 5 · Forgot password

1. From Log in: Forgot password.
2. They enter an email. They always see the same success screen, whether or not the email exists.
3. The email link opens reset, once, for one hour.
4. They set a new password and land on Home, signed in.

## Journey 6 · Update details and log out

1. Profile. They read their details.
2. Edit profile. They save. Profile shows the new values.
3. Log out, at the bottom of Profile, after a short confirm. They return to Landing.

## What this user does not do in this version

They register for a class, see what they are registered for, and update their own details. That is the product.
