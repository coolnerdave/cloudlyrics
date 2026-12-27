# CloudLyrics privacy policy

## Versions 4.3.0 and 4.3.1

**What changed.** Previous versions could look up songs while the panel was closed. CloudLyrics now waits for you to open compact or fullscreen lyrics and choose a mode. This applies to new listeners and people upgrading. Cancel or press Escape to leave lookup disabled on first use.

### What leaves your browser

Both modes read the current SoundCloud track and player to display artwork and synchronise lyrics. Artwork loads from SoundCloud and its image servers. Each service you contact receives your IP address and may keep request logs under its own policies.

- **Automatic matching** sends the track title and artist, and where available duration and album, to LRCLIB and Better Lyrics. If needed, lyrics.ovh receives the artist and title. When a title swaps letters for numbers, the normal spelling may be tried too. Automatic lookup runs only while a lyrics view is open.
- **Manual search only** skips automatic lyric requests. In either mode, Find lyrics sends submitted terms to LRCLIB. To check timing for a close result, Better Lyrics may receive the matching artist, title, album and duration.
- **Timed comments** is off by default. When you enable it in fullscreen, CloudLyrics may briefly load the public track in an embedded SoundCloud page to read more timestamped comments. SoundCloud can receive the page request with your existing session. CloudLyrics keeps comments in tab memory only and clears them when you turn the feature off.
- **Track & artist** requests the public track page from SoundCloud for the description and the artist's own profile text. If that profile has no biography, the artist name goes to Wikipedia, with the song title when several artists share the name. These requests start when you open the sleeve.
- **Motion artwork** is off unless you choose Motion. It animates the SoundCloud cover already on screen, on your device, and sends nothing.
- **Translate this song** sends lyric lines and the chosen language pair to MyMemory only when you request translation.
- Sharing a lyric image, copying, downloading or posting to X is initiated by you. Your chosen destination receives what you share.

CloudLyrics processes audio frequency information locally for visual effects. It does not upload your audio, run analytics, show ads or sell user data. CloudLyrics uses and transfers user data in accordance with the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/policies#user-data), including its Limited Use requirements.

### Your choices and storage

Change modes or withdraw consent under **Lyrics & privacy** in the fullscreen settings or compact gear. Closing both views stops automatic lookup. Withdrawal closes the active view and requires you to choose again before resuming. Requests already sent cannot be recalled.

Your choice, viewing preferences and saved matches stay in browser extension storage. So do effects you place on words, which are saved with the track link, artist, title, length and times, but not the lyric text. Automatic results and translations use temporary memory. To limit repeat requests, the extension can keep up to 300 failed Better Lyrics lookup keys (format, title, artist, duration and optional album) and service retry times in browser session storage. A missing recording suppresses that lookup for up to 24 hours, an authorization failure for one minute. Withdrawing consent clears these entries. A saved match can include the public track URL, lyrics, credits and timing. The extension keeps up to 50 matches within 2 MiB. To remove one, open Find lyrics and choose **Forget saved lyrics** in manual mode or **Use automatic lyrics** in automatic mode. Withdrawing consent preserves your saved choices. Uninstalling removes extension storage. Older versions may have left cached lyrics in SoundCloud site storage. Clearing that site data may sign you out.

### This website

cloudlyrics.org sets no cookies, has no analytics or ads and stores nothing in your browser. It is hosted on GitHub Pages, which logs visitor IP addresses for security. Links to the browser stores, GitHub and Ko-fi open their sites, which follow their own policies. Browser stores can count visits and installs on their own pages, and the Chrome Web Store may use Google Analytics for this. If you email us, we receive your address and message.

Questions? [hello@cloudlyrics.org](mailto:hello@cloudlyrics.org)

---

## Version 4.2.0

CloudLyrics reads the current track and player on SoundCloud to find and synchronise lyrics. Automatic lookup can run even when the lyrics panel is closed. Track titles and artists are sent to LRCLIB, Better Lyrics and, when needed, lyrics.ovh. Matching can include recording duration and album. Manual lyric searches send your search terms to LRCLIB. Better Lyrics may also receive details of the best match to check for more precise timing. Last.fm and Wikipedia receive artist names for biographies. Wikipedia may also receive track titles. Artwork and thumbnails load from SoundCloud and Wikimedia. These requests disclose your IP address to the receiving service.

Translation is optional. When you choose Translate this song, MyMemory receives lyric lines and the selected language pair. Turning translation off stops outstanding work. It cannot retract lines already sent. Providers apply their own privacy and retention rules.

Preferences and saved manual matches stay in browser extension storage. Saved matches may contain the SoundCloud track URL, lyrics, credits and timing. Up to 50 selections are retained within a 2 MiB budget. In Find lyrics, choose Use automatic lyrics to remove a saved selection. Automatic results and translations use temporary memory. Older builds may have left cached lyrics in SoundCloud site storage. Clearing SoundCloud site data removes those entries and may sign you out.

Audio visualisation processes frequency information locally. This build has no analytics or advertising tracker. Sharing, copying and saving lyric images are user actions. External sharing destinations receive the information you choose to share.

Questions about privacy? Contact [hello@cloudlyrics.org](mailto:hello@cloudlyrics.org).

---

# Previous policy for version 4.1.11 and earlier

**Last updated: May 2026**

CloudLyrics is a browser extension that displays lyrics for tracks playing on SoundCloud.

## Data we collect

CloudLyrics collects minimal anonymous data for product improvement only:

- **Install and update events** — when you first install or update the extension, a single anonymous event is sent to Google Analytics 4. This contains no personal information, no user identifier, and no browsing data. It is used solely to count how many people are using the extension.

We do not collect, store, or sell any personal data. We do not track your listening history, browsing behaviour, or any identifying information.

## Network requests made by the extension

CloudLyrics makes the following outbound requests to provide its features:

| Destination | Purpose |
|---|---|
| `lrclib.net` | Fetch synced lyrics for the current track |
| `api.lyrics.ovh` | Fallback lyrics source |
| `api-v2.soundcloud.com` | Fetch timed community comments for the current track (uses your SoundCloud session) |
| `ws.audioscrobbler.com` (Last.fm) | Fetch artist bio, genre tags, listener count, and similar artists |
| `en.wikipedia.org` | Fetch artist and song summaries |
| `api.mymemory.translated.net` | Translate the active lyric line on request (T key). Only the lyric text is sent — no user data. |
| `cloudlyrics-worker.thekidslush.workers.dev` | License key validation and YouTube video resolution for art styles |
| `www.google-analytics.com` | Anonymous install/update event (see above) |

Requests to lyrics and artist info sources contain only the track title and artist name visible in the SoundCloud player. No personal or identifying information is transmitted.

## Data stored locally

- **Style preferences** — your chosen background, art style, and visual theme are stored in `chrome.storage.local`. This data never leaves your device.
- **Lyrics cache** — fetched lyrics are cached in `localStorage` for up to 7 days so they load instantly on revisit. The cache is keyed by artist name and track title only. It is never transmitted anywhere.
- **Comments trial count** — if you use the timed comments feature, the number of tracks you've tried it on is stored in `chrome.storage.local` to enforce the free trial limit. This never leaves your device.

## Permissions

The extension requests the following permissions:

- **`https://soundcloud.com/*`** — to read the currently playing track
- **`https://api-v2.soundcloud.com/*`** — to fetch timed comments
- **`https://lrclib.net/*`** — to fetch lyrics
- **`https://api.lyrics.ovh/*`** — to fetch lyrics (fallback)
- **`https://en.wikipedia.org/*`** — to fetch artist and song information
- **`https://ws.audioscrobbler.com/*`** — to fetch artist information
- **`https://api.mymemory.translated.net/*`** — to translate lyrics on demand
- **`https://www.google-analytics.com/*`** — for anonymous install/update events
- **`storage`** — to save your preferences locally

## Third-party services

- **Stripe** — if you purchase premium access, payment is processed entirely by Stripe. CloudLyrics never sees or stores your payment details.
- **Cloudflare Workers** — our backend handles license key delivery and YouTube video lookup. No personal data is stored.

## Changes to this policy

If the extension changes in a way that affects privacy, this document will be updated.

## Contact

Questions or concerns: [hello@cloudlyrics.org](mailto:hello@cloudlyrics.org)
