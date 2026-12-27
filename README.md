# Panem Broadcast Network

Needs Node 20.9 or newer.

    npm install
    npm run dev        # http://localhost:3000

Backend to wire in later: `app/api/redeem/route.js`
- POST {code}  -> returns {key} (currently a fixed demo key)
- GET ?code=KEY&player=NAME -> must reply "OK..." for the mod (set as redeem_url)
