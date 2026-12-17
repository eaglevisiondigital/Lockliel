# Static media preview

Run `npm run build:watch` then `npm run dev:watch` from the repository root.
Open `http://127.0.0.1:4173/watch/`. The short is at `/watch/#short`.
The local target is `dist/watch`. The deploy-preview build explicitly selects
`out/watch` after the normal static export. No public page links to this path.

## Fixtures

Both two-minute MP4s use a generated still of a fictional presenter and
synthesized readings. Each file has its own narration timing. The teaching
also has WebVTT captions. The 1769 KJV comes from the pinned `kjv` package's
public-domain JSON data only. The preview removes the paragraph and italics
markup and preserves verse wording. The index checks 66 books, 1,189 chapters
and 31,102 verses. No external scripture service is used.

The player accepts a Bunny Stream MP4 fallback with 720p encoding enabled.
Its public host is supplied via `VITE_LOCKLIEL_BUNNY_HOST`. Optional
`VITE_LOCKLIEL_BUNNY_TEACHING_ID` and `VITE_LOCKLIEL_BUNNY_SHORT_ID` select
the corresponding video GUIDs from the dedicated library. A selected ID must
match the map for that cut. These are client-visible build settings. Never put
credentials in them. Unconfigured IDs select the labeled local test files.

## Cue format

```json
{
  "version": 1,
  "videoId": "test-short",
  "cues": [
    { "start": 1.5, "end": 9.65, "reference": "Hebrews 11:1" },
    { "start": 11.6, "end": 19.06, "reference": "Romans 10:17" }
  ]
}
```

Use one map per rendered cut. Times are nonnegative seconds on that file's
media clock. Start is inclusive, end exclusive. Sort by start and leave gaps
as needed. Each interval must have positive duration and cannot overlap.
Use a book name, chapter and verse or same-chapter range such as
`John 3:16-17`. The map supplies references only. The reader and cards take
all verse text from the KJV index.

The teaching reader opens at the first passage and holds the latest cue
between references. Manual navigation pauses following. Use Follow video to
resynchronize. Short cards disappear between cues. Opening a card pauses the
short and closing the reader restores the prior playback state.

## Verification

Run `node --import ./tests/support/network-guard.mjs --test tests/watch-*.test.mjs`.
Also check the built preview at desktop and phone widths.

1. Play across 10.1 seconds and seek backward. The teaching moves between
   Hebrews 11:1 and Romans 10:17. Check captions and page-turn mute.
2. Type a verse range and try an invalid reference. Voice lookup requires
   explicit confirmation and a browser supporting speech recognition. The
   browser may send audio to its recognition service.
3. Add a timestamp in a test note, switch viewers, reload, then jump back.
   Viewer slots only separate local test data. Anyone using this browser
   can select either slot. Never enter personal information.
4. Play the short. Open the first card after 1.5 seconds. Verify the
   highlighted passage and return to the same point. Seek into the gap at
   10 seconds. The presenter retains the same frame size throughout.
