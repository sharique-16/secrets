# Secrets

A small Express app that fetches a random secret from the [App Brewery Secrets API](https://secrets-api.appbrewery.com/) and displays it in the browser.

## Setup

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy (Render)

1. Push this repo to GitHub.
2. Sign in at [render.com](https://render.com) with GitHub.
3. **New** → **Blueprint** → select this repo (Render reads `render.yaml`), or **New Web Service** with:
   - **Build command:** `npm install`
   - **Start command:** `npm start`
4. Deploy. Your live URL will look like `https://secrets-xxxx.onrender.com`.

## Stack

- Node.js (ES modules)
- Express
- EJS
- Axios
