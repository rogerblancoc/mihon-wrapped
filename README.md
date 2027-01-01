# mihon-wrapped

A yearly reading recap made from a [Mihon](https://mihon.app) backup: hours, top series, streaks, binges and more.

The recap is all in `index.html`, and `cover.html` shows covers. There are no dependencies, no build step and no server. The backup is read in the browser and never uploaded, and the page's content security policy blocks connections to other sites.

Top series shows covers. A backup holds links to covers rather than images, so opening one makes your browser try those links. Many manga sites refuse requests from other pages, so it then asks AniList, if the backup has the series' AniList ID. If neither works, the card says why. The sites contacted see your IP address and which covers you load. Each cover loads in `cover.html`, which is given only that cover's link and AniList ID.

## How to use it

1. In Mihon, open More, Settings, Data and storage, Create backup. Keep chapters and history ticked.
2. Open the site and choose the `.tachibk` file.

Mihon keeps only the last time each chapter was opened. Rereads therefore count in the later year, and older years look smaller than they were.

## Run it locally

There is nothing to install or build. Open `index.html` in a browser.

To run the tests: `node test.mjs`

## Publish it with GitHub Pages

In the repository, go to **Settings → Pages → Deploy from a branch** and choose `main` and `/ (root)`.

## Files

| File | Contents |
|---|---|
| `index.html` | The recap: reading the backup, the numbers and the page |
| `cover.html` | Loads one cover, kept apart from the recap |
| `test.mjs` | Tests for reading backups and the numbers |
| `favicon.svg`, `apple-touch-icon.png` | Mihon's app icon |
| `OFL-Roboto.txt`, `Apache-Mihon.txt` | Licences of the font and the icon |

## Credits

[Mihon](https://mihon.app) is made by the Mihon Open Source Project. This is an unofficial project, not affiliated with it. The icon is Mihon's, and the colours follow its default theme.

## License

[GNU General Public License v3.0](LICENSE). The Roboto font embedded in `index.html` keeps its own [SIL Open Font License](OFL-Roboto.txt), and the icon keeps its [Apache License 2.0](Apache-Mihon.txt).
