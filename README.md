# The Decision Room

An interactive two-minute leadership scenario for the SCH244 Leadership & Professionalism GER exhibition.

**Live experience:** https://eslammohamed202220-beep.github.io/decision-room-sch244/

![Desktop preview](./assets/preview.png)

## What visitors do

1. Choose a venue with limited information.
2. Choose how to lead a time-pressured team discussion.
3. Hear three facts held by different teammates.
4. Revisit the venue decision.
5. Receive a scenario-based leadership decision profile with a strength and a suggested next move.

The activity illustrates how groupthink and one-way communication can hide useful information. The profile is a reflection on one scenario, not a psychological assessment or personality diagnosis.

## Run locally

No build step or account is required. Serve this folder with any static HTTP server:

```sh
python -m http.server 4173
```

Then open http://127.0.0.1:4173/.

## Files

- `index.html` — accessible, responsive experience; all CSS and JavaScript are inline.
- `assets/leadership-hero.png` — original generated illustration used in the experience.
- `assets/preview.png` — screenshot of the actual desktop layout.

## Content and attribution

The educational framing is based on SCH244 Lecture 7 (Communication & Leadership) and Lecture 8 (Leadership & Group Dynamics). The scenario and illustration were created for this exhibition. No personal answers are stored or sent to a server. The site does not require external runtime services.

This project is for public viewing. No license for reuse is granted.
