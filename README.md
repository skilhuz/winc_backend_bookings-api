# BED Final project - Bookings API

This is the final project for the backend module of Winc Academy. It is a REST API for an online booking app using Express, Prisma, Sentry.io, and SQLite.

A DSN is not provided because that would be a security issue. If you download this to test then you'll need to create your own .env file, get a Sentry account, grab your DSN from Sentry, and paste it into your .env. I've provided an exmaple of what text should go into your .env file.

---

## Requirements

- Node.js 18 or higher
- A free [Sentry](https://sentry.io) account (optional: the API runs without a DSN, but errors won't be reported)

## Setup

**1. Install dependencies**

```
npm install
```

**2. Create your `.env` file**

A real `.env` is not included, because it contains secrets. Copy the example:

```
cp env-file-example.txt .env
```

Then open `.env` and fill in:

- `AUTH_SECRET_KEY`: any long random string (it signs the login tokens)
- `SENTRY_DSN`: the DSN from your Sentry project (leave empty to skip Sentry)

## Running and testing (two terminals)

You need two terminals open in the project folder. **Terminal 1 must stay running** while you use terminal 2.

**Terminal 1: reset the database and start the server**

```
npm run reset-db
npm run dev
```

`reset-db` rebuilds the SQLite tables and loads the seed data. The server then
listens on http://localhost:3000. Wait for the "listening" message before moving on.

**Terminal 2: run the automated tests**

```
npm test
```

This runs the Postman collections with Newman: first the positive tests, then
the negative tests. Expected result: both runs finish with **0 failed**.

> Run `npm test` once per reset. The negative tests expect the records the
> positive tests deleted. If you want to run the tests again, run
> `npm run reset-db` first and restart the server.`

---

## General thoughts

This module was, I'll admit, the biggest out-of-my-comfort zone. While I feel comfortable-ish given my background in frontend and javascript as a digital designer, the idea of databases and server-side programming used to make me wince. But having gone through the module, the exercises, and finally this very project, I can walk out of this with at least a nice solid foundation that I can use at work WITH backend developers without necessarily becoming one myself. And I'll actually understand them now. That's, for me, a big win. I learned A LOT, that's for sure.

## AI usuage

AI has been used to explain and break down concepts during the module and used to debug in the project to catch errors like mispellings, finding missed components like forgetten .js to some import links and a missing or wrongly placed ,/)/}/ that broke code. It notified me around larger errors created from VScode auto-completion that required tracking down to redo. The amount of times I had to go back and redo req, res - even id, because VScode decided it should be requestAnimationFrame or resizeBy almost drove me insane. I also used it to troubleshoot prisma seed to work with the terminal because import from ... assert { type: "json" } only brought errors and I then found out import assert is depreciated for new verzions of node - so the seed script reads the JSON files with fs and JSON.parse.
