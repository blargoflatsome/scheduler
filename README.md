# scheduler

Find a day your whole D&D party can play. Make an event, send each player their own link, and see which days work for everyone. No accounts and no database to set up.

## What it does

- Players tap days as **Free** or **Maybe** for this month and next.
- You see the days everyone's free, the days that work if the maybes say yes, and the closest misses.
- It remembers your players, and fills in their days from last time.
- Optional phone alerts when someone saves.

## Try it on your computer

You need [Node.js](https://nodejs.org) 20.19 or newer and [Git](https://git-scm.com).

```sh
git clone https://github.com/blargoflatsome/scheduler.git
cd scheduler
npm install
npm run dev
```

Open <http://localhost:3000>. Data is saved in `.data/partyfinder` on your computer. Links made here only work on your computer, so put it online before sending them to players.

## Put it online (Netlify)

1. Fork this repo on GitHub.
2. In [Netlify](https://www.netlify.com), choose **Add new project**, then **Import an existing project**, and pick your fork.
3. Keep the settings it reads from `netlify.toml` and deploy.

Your data is stored in Netlify Blobs, with nothing to configure. Other hosts need a different storage driver in `nuxt.config.ts` (under `nitro.storage`, see [Nitro storage](https://nitro.build/guide/storage)).

## Schedule a session

1. **Make an event.** Enter a name for it, your name, and your players (one per line). Press **Create event and links**.
2. **Save your host link.** It's shown at the top of the results page. It's the only way back in, and anyone with it can see every answer.
3. **Send each player their own link** with **Send link** or **Copy**.
4. **Mark your own days** with **Set my days**.
5. **Players pick days**: tap once for Free, twice for Maybe, three times to clear, then **Save**.
6. **Pick a date** from **Best days**, or tap a day on the calendar to see who can make it.

On your next event, tick saved players instead of retyping them.

## Phone alerts (optional)

1. Install the free [ntfy](https://ntfy.sh) app.
2. Subscribe to the alert topic shown under **Phone alerts (ntfy)** when making an event, or under **Alerts and settings** afterwards.
3. Press **Send test alert** to check it.

Anyone who knows the topic name can read the alerts, so keep it random.

## Good to know

- There are no logins. Anyone who finds your site's address can make their own events on it, using your Netlify allowance. Don't post the address publicly.
- Your list of events and players is tied to a key saved in your browser. On another device, open a host link to add that event there.
- An event covers the month you make it and the next one.

## Where the code is

| What | Where |
| --- | --- |
| Pages | `app/pages/schedule/` |
| Calendar | `app/components/schedule/MonthGrid.vue` |
| Browser helpers | `app/composables/useSchedule.ts` |
| API | `server/api/schedule/` |
| Storage, links, alerts | `server/utils/schedule.ts` |
| Colours | `app/assets/css/main.css` |

## License

[MIT](LICENSE)
