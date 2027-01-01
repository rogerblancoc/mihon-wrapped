# mihon-wrapped

A yearly reading recap made from a [Mihon](https://mihon.app) backup: hours, top series, streaks, binges and more.

Everything is in `index.html`. It has no dependencies, no build step and no server. The backup is read in the browser and never uploaded, and the page's content security policy blocks outgoing connections.

## Use

1. In Mihon, open More, Settings, Data and storage, Create backup. Keep chapters and history ticked.
2. Open `index.html` in a browser and choose the `.tachibk` file.

## Limits

Mihon keeps only the last time each chapter was opened. Rereads therefore count in the later year, and older years look smaller than they were.

## Test

    node test.mjs

## Licence

GPL-3.0. Unofficial, and not affiliated with the Mihon project.

Colours follow Mihon's default theme. The embedded Roboto font is under the SIL Open Font License, in `OFL-Roboto.txt`.
