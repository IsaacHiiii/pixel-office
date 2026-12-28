# Isaac's office

A cozy pixel office where five small workers bring me my daily reports.

**[Open the live demo](https://isaachiiii.github.io/pixel-office/)**

![Workers walking and chatting in the pixel office](screenshots/office.gif)

*Everything in this demo is made up: the reports, to-dos, deadlines and research programmes. My real office runs privately inside Claude.*

## Why I made it

Every morning, my scheduled tasks in Claude check my mail, calendar, hackathons and research placements. I wanted all their reports in one place, so I can read them fast.

## What it brings me

I open one page and start with the Lead, who sums up everyone's news. A red mark shows which workers have something I haven't read. My to-dos and deadlines are on the same page.

The workers also type, walk around, take breaks and chat with each other. The sky outside follows the time of day.

| Worker | Brings me |
| --- | --- |
| Lead | One summary of everything |
| Morning brief | Mail and calendar for the day |
| Check-ins | Anything new in the last few hours |
| Hackathons | Hackathons I can join |
| Research | Summer research placements |

## Daily reports

![Opening the Lead, Hackathons and Morning brief reports](screenshots/reports.gif)

Click a worker to read their report. "Read next" goes to the next one I haven't read.

## Today

![Ticking a to-do, adding a new one and starting the focus timer](screenshots/today.gif)

What to do now and what is coming up. I can tick, skip or add things. "Focus 25 min" starts a timer on the office wall clock.

## Research map

![Moving around the research map and opening a programme](screenshots/map.gif)

The pin colour shows how soon a placement closes. Click a pin to see the dates, the money and a short note, or star it to save it.

## On a phone

<img src="screenshots/phone.png" alt="The office on a phone" width="260">

## How it works

The page is plain HTML, CSS and JavaScript, with no libraries and no build step. The room and the map are drawn on canvas. Workers plan their routes ahead so they don't walk into each other.

- `index.html`: the page
- `office.js`: the room, the workers and how they move
- `map.js`: the research map
- `demo.js`: the made-up reports

To run it yourself, download the files and open `index.html`.

My real office can also answer questions and write new reports. Those only work inside Claude, so they aren't in this demo.

## Credits

Made by Isaac. Fonts: [Pixelify Sans](https://github.com/eifetx/Pixelify-Sans) and [Geist](https://github.com/vercel/geist-font), both under the SIL Open Font License. Map shapes: [Natural Earth](https://www.naturalearthdata.com/).
