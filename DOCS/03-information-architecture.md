# 03 · Information architecture

[Contents](README.md)

## Screen map

```mermaid
flowchart TD
  landing["Landing"]
  login["Log in"]
  register["Register"]
  forgot["Forgot password"]
  reset["Reset password"]
  home["Home"]
  schedule["Schedule"]
  profile["Profile"]
  edit["Edit profile"]

  landing --> login
  landing --> register
  login --> forgot
  forgot --> reset
  login --> home
  register --> home
  reset --> home
  home --> schedule
  home --> profile
  schedule --> home
  schedule --> profile
  profile --> home
  profile --> schedule
  profile --> edit
  edit --> profile
  profile --> landing
```

Google is not a screen inside the site. It is a hop out and back, specified in [Continue with Google](screens/05-google.md).

## Public and private

| Route                                          | Who can open it                                            |
| ---------------------------------------------- | ---------------------------------------------------------- |
| `/`                                            | Guest. A signed-in user is redirected to `/home`           |
| `/login` `/register` `/forgot-password`        | Guest. A signed-in user is redirected to `/home`           |
| `/reset-password`                              | Anyone with a valid link. After success they are signed in |
| `/home` `/schedule` `/profile` `/profile/edit` | Signed-in only. A guest is redirected to `/login`          |

After sign-in, return to the URL they tried to open, if there was one. Otherwise go to Home.

Deep links to `/schedule` while signed out are preserved through log in and register. Do not dump the user on Home if they came for the schedule.

## Bottom bar

Shown only when signed in, and only on Home, Schedule, and Profile. Hidden on Edit profile and on every auth screen.

| Slot   | Route       | Label   |
| ------ | ----------- | ------- |
| Left   | `/home`     | Home    |
| Center | `/schedule` | Classes |
| Right  | `/profile`  | Profile |

Three destinations, not four. There is no plus button and no generic "register" tab. Registration happens on a class card.

The active item is marked by weight and by a color, and its name stays visible. Tapping the active item does not reload the page.

## Top bar

On signed-in screens: the product name, `MyStudio`, aligned to the left. No bell, no chat, no menu.

On Edit profile the top bar becomes the title "Edit profile" and a Back control. The bottom bar is hidden, so Save is the only action at the bottom.

Auth screens have no bars.

## Back

- Edit returns to Profile. If there are unsaved changes, ask before leaving.
- Forgot password returns to Log in.
- There is no other screen stack. The bottom bar is the navigation.

## Depth

No signed-in task needs more than two screens:

- Book: Home to Schedule, and the action is on the card.
- Cancel: on the card, on Home or on Schedule.
- Edit details: Profile to Edit.

There is no class-detail screen. Everything needed to decide is on the card. A separate screen would add a tap and no new information.
