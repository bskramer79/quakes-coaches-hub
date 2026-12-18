# Nebraska Quakes Coaches Hub

Backup and version history for the code behind the Coaches Hub Google Site:
https://sites.google.com/view/nebraskaquakescoacheshub/

The site runs on Google Sites. This repo is only a backup. Changing a file here does **not** change the site.

## Where the code lives on the site

`hub.html` is the whole hub. It goes in the one **Custom Embed** box on the site's **Home** page, which you reach through the site editor:
https://sites.google.com/u/1/d/12PxuTcspMuREOW7BEfqE9YiBbcFlQMM3/p/1wsGLZ5dErhJlczJwPPcEmat6cfDSiCQZ/edit
(sign in as the bskramer79 Gmail account).

To update the site:
1. In the editor, click the embed, click the pencil (Edit), choose "Embed code", and replace everything with the contents of `hub.html`.
2. Click Next, then Save.
3. Click **Publish** (top right) to make the change live.

**Logo:** the Quakes logo is stored inside the live embed as a long image string on the `LOGO_URL` line. In this repo that line reads `'__LOGO__'`, which keeps the file readable. Before pasting this file into the site, copy the `LOGO_URL` value from the current embed. If you skip that, the hub shows the text "Quakes" where the logo goes.

## Where the data comes from

The hub reads these Google Sheets, each published to the web as CSV (File > Share > Publish to web):

| Setting | What it is |
|---|---|
| `DRILLS_CSV_URL` | Drill submissions (Google Form responses). Only rows with **Approved** ticked show up. |
| `PLANS_CSV_URL` | Practice plan submissions (Google Form responses). Same Approved rule. |
| `ROSTER_CSV_URL` | "Quakes Team Roster (Coaches Hub)" sheet. Columns: Age, Level, Head Coach, Phone, Email, GameChanger Link (matched by header name). |

The sheets refresh on the hub within about 5 minutes of an edit.

## Settings at the top of the script

Everything you'd normally change sits at the top of the `<script>` section of `hub.html`:

- `LOGO_URL`: the logo image (see above).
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
