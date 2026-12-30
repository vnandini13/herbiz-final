# HerBiz
Needs Node.js 22.9 or newer.

## Run
    npm install
    cp .env.example .env      (Windows: copy .env.example .env)
    # paste your key from https://platform.claude.com after ANTHROPIC_API_KEY=
    npm start                 -> http://localhost:3000

The key stays on the server. Never commit .env or put the key in public/.

## Structure
    server.js            backend: login, registration, /api/chat
    public/index.html    header, footer, chat window
    public/app.js        pages, filtering, cart, forms, chat
    public/products.js   product listings (edit here)
    public/styles.css    design
    public/images/       cropped from your screenshots; replace with originals (same names)

## Before going live
Accounts are stored in users.json and sessions in memory: use a database. Use HTTPS with NODE_ENV=production,
rate-limit login and registration, remove the demo buttons, and set a spend limit on your API key.
