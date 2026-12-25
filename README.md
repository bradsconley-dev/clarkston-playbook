# Clarkston Playbook

An offline basketball play designer for Clarkston Wolves basketball. Draw offensive and defensive plays on the Dan Fife Fieldhouse floor, step through them, animate them and keep a playbook for each team.

Version: v1.0.8-clarkston

## Features
- Half-court and full-court views on the Clarkston floor (a drawn NFHS court is available as a fallback)
- Offense 1-5, defense X1-X5 and a ball, with quick sets (5-out, 4-out 1-in, 1-4 high, 1-4 low, Horns, Box (BLOB), SLOB, 2-3 zone, man-to-man)
- Standard diagram lines: cut, dribble, pass, shot, screen and handoff
- Multi-step plays with smooth animation
- Separate playbooks for Varsity, JV and Freshman
- Plays grouped with offense and inbounds (BLOB / SLOB) first, plus All Offense and All Defense views
- Search, duplicate, rename, reorder and delete plays
- Backup and restore as a JSON file, save each step as a PNG, and print
- Optional **Share / Cloud sync**: sign in with Google, upload plays, and copy a view-only link for the current team

## Use
Open the site on a phone or iPad and use **Add to Home Screen**. After the first visit it works with no internet connection.

To get an update on an installed copy, fully close the app and reopen it.

Tap **Share** on the play list to sign in, sync, and copy a view-only link. Viewers open that link in a browser; they do not sign in, and their own saved plays are never touched.

## Data
Plays are stored on the device, in the browser's local storage (keys start with `cl_pb_`). That local copy is always the source of truth. Cloud sync is an add-on: when a coach signs in, plays copy up to the same Firebase project as Clarkston Stat Tracker. Cloud sync never overwrites the plays on the phone. Use **Backup** regularly to keep a file copy of your plays.

View-only links open `view/?view=<teamId>`. That page has no Home Screen manifest, so it does not take over an installed Playbook app.

## Files
- `index.html` - the whole app in one file
- `view/index.html` - standalone view-only page for share links
- `manifest.webmanifest` - install settings
- `sw.js` - offline cache
- `icons/` - app icons
