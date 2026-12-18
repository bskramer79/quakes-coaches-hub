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

The hub reads these Google Sheets, each published to the web as CSV (File > Share > Publish to web):

| Setting | What it is |
|---|---|
| `DRILLS_CSV_URL` | Drill submissions (Google Form responses). Only rows with **Approved** ticked show up. |
| `PLANS_CSV_URL` | Practice plan submissions (Google Form responses). Same Approved rule. |
| `ROSTER_CSV_URL` | "Quakes Team Roster (Coaches Hub)" sheet. Columns: Age, Level, Head Coach, Phone, Email, GameChanger Link (matched by header name). |

The sheets refresh on the hub within about 5 minutes of an edit.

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
