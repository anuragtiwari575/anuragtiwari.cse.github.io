# Visitor and download counter

The footer shows the number of visitors and downloads, and each file on the Teaching, Research and Publications pages shows its own downloads. The numbers are kept in a free Firebase Realtime Database.

## Setup (once)

1. Open https://console.firebase.google.com with a Google account and create a project. Google Analytics is not needed.
2. Go to **Databases & Storage > Realtime Database > Create database**. Choose the location nearest to you and **locked mode**.
3. Open the **Rules** tab, replace everything there with the content of `database.rules.json`, and publish.
4. Copy the address shown on the **Data** tab and put it in `src/data/site.js` as `counter.database`.
5. Push to `main`.

Set `counter.database` back to `null` to switch the counter off.

## How it counts

- One browser is one visitor. The same person on a phone and a laptop is two.
- A click on a file is one download, also when a PDF only opens in the browser. "Save link as" and direct links from other sites are not counted.
- A renamed or moved file starts again from zero. The total stays.
- Nothing is counted on a local preview.
- To correct a number, edit it on the **Data** tab. Visitors of the site can only add 1 at a time, but someone determined could add many.
