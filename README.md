# Nebraska Quakes Coaches Hub

Code for the hub embedded in the Coaches Hub Google Site:
https://sites.google.com/view/nebraskaquakescoacheshub/


## How the site uses this repo

The hub is served by GitHub Pages from this repo's `main` branch:
https://bskramer79.github.io/quakes-coaches-hub/

The **Home** page of the Google Site holds one embed set to "By URL" with that address. Saving a change to `main` updates the live hub within a minute or two. You don't have to paste anything into Google Sites or click Publish.

- `index.html` is the whole hub (layout, styles and script).
- `logo.jpg` is the Quakes logo shown in the header.

The site editor (sign in as the bskramer79 Gmail account) is at
https://sites.google.com/u/1/d/12PxuTcspMuREOW7BEfqE9YiBbcFlQMM3/p/1wsGLZ5dErhJlczJwPPcEmat6cfDSiCQZ/edit
You only need it for things outside the hub, like the page title or the embed's size.

To undo a bad change, revert the commit on `main`. The previous version goes live again in a minute or two.

## Where the data comes from

Most of the hub's content comes from the **Quakes Coaches Hub Content** Google Sheet (in Brian's Drive), which is published to the web. Each tab feeds one part of the hub:

| Tab | What it controls |
|---|---|
| Roster | Teams & Coaches table. Columns: Age, Team Name, Level, Head Coach, Phone, Email, Practice Location, GameChanger Link (matched by header name). Two coaches can share a cell, separated by / or ;. |
| Quick Links | Home quick links (Name, Link, Show on Home). The Indoor/Outdoor schedule buttons and the Drill Videos link are found here by name. |
| Books | Coaching book list (Category, Title, Author, Link). A blank title shows "Title to add". |
| Umpire Steps | Steps for booking an umpire. |
| Org Contacts | Organization contacts table (Role, Name). |
| New-Coach Checklist | Checklist on the Teams & Coaches tab. |
| Events | Upcoming events and the calendar (Date, Event, Details, Type: Meeting, Practice, Clinic, LEAD or Social). |
| Settings | Umpire Contact, Google Calendar ID, Draft Banner (Yes/No). |

The hub reads each tab by its gid (see `CONTENT_TABS` in `index.html`). Renaming a tab is fine; deleting one and recreating it changes its gid. Edits show up on the hub within about 5 minutes. The values in the code are only fallbacks for when the sheet can't be reached.

Drills and practice plans come from their own Google Form response sheets (`DRILLS_CSV_URL`, `PLANS_CSV_URL`). Only rows with **Approved** ticked show up.

## Settings at the top of the script

Everything you'd normally change sits at the top of the `<script>` section of `index.html`:

- `LOGO_URL`: the logo image file (`logo.jpg`).
- `TEAM_TAB_NAME`: the label on the Teams & Coaches tab.
- `DRILL_FORM_URL`, `PLAN_FORM_URL`: the Google Forms coaches use to submit drills and plans.
- `DRILLS_CSV_URL`, `PLANS_CSV_URL`, `ROSTER_CSV_URL`: the published sheets listed above.
- `COACH_INFO_URL`: the coach info doc.
- `OUTDOOR_SCHEDULE_URL`, `INDOOR_SCHEDULE_URL`: the practice schedule sheets. An empty value shows a yellow "link needed" note.
- `DRILL_VIDEOS_URL`: the private or unlisted YouTube channel for drill videos.
- `UMPIRE_CONTACT`, `UMPIRE_STEPS`: who to contact to book an umpire, and the steps.
- `QUICK_LINKS`: the buttons on the Home tab.
- `BOOKS`: the coaching book list.
- `CALENDAR_ID`: a public Google Calendar for the Events tab. While it's empty, `SAMPLE_EVENTS` shows instead.

## Tabs

Home, Drill Library, Practice Plans (plan builder with download, print and copy), Teams & Coaches, Events, Coach Resources, Quakes LEAD.

## Kramer 14U player site

`14u-kramer/index.html` is a separate site for the Kramer 14U players and families. The hub doesn't link to it or use it:
https://bskramer79.github.io/quakes-coaches-hub/14u-kramer/

Its tournaments, roadmap, skills and packing list are the lists under `EDIT THESE` in the file. Keep player names, photos, phone numbers, and practice times and locations off it, because anyone with the link can open it.
