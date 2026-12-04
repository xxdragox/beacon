# [1.40.0-mc7.29](https://github.com/xxdragox/beacon/compare/v1.40.0...main) (2026-12-04)

Fork changes (xxdragox/beacon):

* Shared family calendars: in Settings → Calendar, tick "Shared with everyone" on a connected calendar (such as the family calendar). On the dashboard, that day's events from it show once in an "Everyone" band across the top of the per-member columns, instead of under one person's column. This applies even when the calendar is also linked to a family member. On phones the band stacks its events like a column.

# [1.40.0-mc7.28](https://github.com/xxdragox/beacon/compare/v1.40.0...main) (2026-11-10)

Fork changes (xxdragox/beacon):

* Birthday decorations are lighter on wall tablets: about half the ribbons and confetti in the "Happy Birthday" banner (6 ribbons, 8 confetti) and on the birthday screen saver (7 ribbons, 10 confetti). The flags, cake and candles are unchanged.

# [1.40.0-mc7.27](https://github.com/xxdragox/beacon/compare/v1.40.0...main) (2026-11-10)

Fork changes (xxdragox/beacon):

* Family birthdays: set a birthday (month and day) on each family member in Settings → Family, and Beacon celebrates it every year:
  * month view: the day gets a soft wash in the person's color, swinging party flags along the top and a small cake with three flickering candles
  * week view: the same on that day's column header
  * on the day, a "Happy Birthday, Ava!" banner with flags, hanging ribbons, falling confetti and a big cake sits above the calendar and the dashboard; × hides it for the rest of the day
  * on the day, the screen saver shows a large cake and the greeting under flags, ribbons and confetti instead of the clock (it takes over from the Christmas countdown for that day)
  * shared birthdays list every name ("Ava and Ben"); 29 February birthdays are celebrated on 28 February in non-leap years
  * only opacity and transform animate, and everything stands still when the device asks for reduced motion

# [1.40.0-mc7.26](https://github.com/xxdragox/beacon/compare/v1.40.0...main) (2026-11-01)

Fork changes (xxdragox/beacon):

* Christmas countdown: the numbers and the lights around them no longer resize every second. The display font has no fixed-width digits, so each digit now gets a fixed slot as wide as "0", its widest digit. Days are always two digits ("09"), so the frame keeps one size all the way to Christmas.

# [1.40.0-mc7.25](https://github.com/xxdragox/beacon/compare/v1.40.0...main) (2026-11-01)

Fork changes (xxdragox/beacon):

* Christmas countdown screen saver decorations:
  * twinkling snowflakes of different sizes across the screen. Each one fades in, shimmers and fades out, then reappears somewhere else at a new size, which also helps against burn-in
  * a string of multicoloured Christmas lights around the countdown (and around "Merry Christmas!" on the day), each bulb twinkling at its own pace. Snow doesn't drift inside the lights, so the numbers stay clear
  * "until Christmas" is bigger, and the current time is on its own line below it after a blank line, a little bigger again, so it doesn't read as part of the countdown. On Christmas Day the date takes the place of "until Christmas"
  * everything that moves animates only opacity on its own layer, which is easy on a wall tablet's GPU; the block's movement range is narrower so the lights always stay on screen

# [1.40.0-mc7.24](https://github.com/xxdragox/beacon/compare/v1.40.0...main) (2026-11-01)

Fork changes (xxdragox/beacon):

* the Christmas countdown screen saver is Christmas green (`#2fa35a`): the numbers, and the colons and labels a little softer. "Merry Christmas!" on Christmas Day is green too. The time and date line stays grey

# [1.40.0-mc7.23](https://github.com/xxdragox/beacon/compare/v1.40.0...main) (2026-11-01)

Fork changes (xxdragox/beacon):

* Christmas countdown screen saver. Settings → Display → Screen Saver Style → "Christmas countdown" shows a large DAYS : HOURS : MIN : SEC countdown to midnight on 25 December, with the current time underneath. On Christmas Day it shows "Merry Christmas! 🎄" with the time and date, and from 26 December it goes back to the normal clock until the countdown is turned on again. It still moves every 30 seconds to avoid burn-in, over a smaller area so the wider text stays on screen. The setting is shared (`christmasCountdownYear`), and new strings are in all 9 languages

# [1.40.0-mc7.22](https://github.com/xxdragox/beacon/compare/v1.40.0...main) (2026-10-27)

Merged upstream Beacon 1.39.0 to 1.40.0 into the fork:

* photo frame and screensaver photos load through the add-on's HA connection (resolve_media), so they work without a browser token
* the notification lead-time setting is respected (it was always 15 minutes)
* the Kiosk Mode setting really hides the sidebar. **Kiosk Mode must stay off** for screens that use the side menu
* more screens, cards and widgets translated; a CI check keeps `beacon/` in sync with the root
* new Beacon Light icon and logo set

Fork changes (xxdragox/beacon):

* the fork's Chores page is kept as is (upstream only translated the old page)
* the Chores and Week Menu cards and the calendar card's Title field use translation keys like the other cards. New strings are in all 9 languages

# [1.38.0-mc7.21](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-27)

Fork changes (xxdragox/beacon):

* calendar cache fixes. In the add-on the cache never filled. The window's local-day calculation used a date format the add-on's Node build may lack, and a refresh that failed before its first network call stayed registered as running forever, so every later refresh returned that failure silently. The day calculation now uses the same method as the iCloud code, failures are logged and retried, background downloads run at most 2 at a time (no burst to iCloud on a cold start), and a write or a newer iCloud change tag that arrives during a running download gets a fresh download after it

# [1.38.0-mc7.20](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-27)

Fork changes (xxdragox/beacon):

* calendar events load from a cache in the add-on instead of a live iCloud round trip per calendar. The add-on keeps each calendar's events from about two months back to six months ahead, saved to disk so a restart starts warm, and every screen shares it. Every 2 minutes one cheap iCloud request (getctag) shows which calendars changed, and only those are refetched; calendars that aren't iCloud are refetched every 15 minutes, and everything at least hourly. Adds, edits and deletes made in Beacon refresh that calendar before the screen reloads. Ranges outside the window, and any cache error, fall back to asking Home Assistant as before. `GET /beacon-action/calendar-cache` shows what's cached; `POST` refetches everything now

# [1.38.0-mc7.19](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-27)

Fork changes (xxdragox/beacon):

* editing and deleting events on an iCloud calendar that was renamed in Home Assistant works again. The iCloud fallback looked the calendar up by its HA display name only, so a calendar shown as "Chris" but named "Personal" in iCloud wasn't found and Beacon reported "This calendar does not support deleting events". It now also tries the calendar's original iCloud name

# [1.38.0-mc7.18](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-26)

Fork changes (xxdragox/beacon):

* the dashboard layout is only saved from Edit mode. A screen holding a stale cached layout used to collide it with the newer one from the server and save the jumbled result over the layout shared by every screen. It now moves its cards to the server's positions instead

# [1.38.0-mc7.17](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-26)

Fork changes (xxdragox/beacon):

* new "Chores" dashboard card (sidebar) that always shows today's chore checklist. The Tasks card only falls back to chores when there are no HA to-do items, so a dashboard can now show tasks and chores side by side

# [1.38.0-mc7.16](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-14)

Fork changes (xxdragox/beacon):

* fetch calendars at most 3 at a time across every load on the screen (was all at once since 1.38.0-mc7.11). Bursts of simultaneous requests got Home Assistant rate-limited by iCloud, which marks calendars unavailable — and HA silently skips event writes to an unavailable calendar. A load that's been superseded (e.g. the dashboard week once the month view starts) stops queuing requests

# [1.38.0-mc7.15](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-14)

Fork changes (xxdragox/beacon):

* "Default calendar view" (Week / Month) in Settings → Calendar: the Calendar tab opens in that view each time; the toolbar toggle still switches while you're there. Replaces the per-screen memory of the last view

# [1.38.0-mc7.14](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-13)

Fork changes (xxdragox/beacon):

* dashboard card titles are larger, full-strength and underlined so they read as section headers
* the Family Calendar card has a title: a custom one from its card settings, else "Today's Schedule" (or "Schedule · Wed, Oct 14" when paged to another day)

# [1.38.0-mc7.13](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-13)

Fork changes (xxdragox/beacon):

* Calendar page color key: a tile per family member (pastel tile, colored initial, name) above the calendar in week and month views, listing exactly the members whose color is on screen — a calendar takes the color of the first member it's linked to, so linked calendars like SES or a shared Family calendar fold under that member. Hide it with ✕; bring it back with "Show color key" in the Calendars menu (remembered per screen)

# [1.38.0-mc7.12](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-13)

Fork changes (xxdragox/beacon):

* 40 chore pictures (make bed, take out trash, vacuum floors, feed pets, …) for chore icons, shown everywhere chores appear (Chores Day/Week/Month/Manage, dashboard checklist, Focus view). The chore form's icon picker lists the pictures above the emoji, and picks a matching picture as you type the chore name until you choose one yourself. Stored as `pic:<name>`; emoji icons still work

# [1.38.0-mc7.11](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-13)

Fork changes (xxdragox/beacon):

* Calendar page **Month** view with a Week | Month toggle (remembered per screen): a month grid of events in their calendar colors, all-day first then timed with start times, "+N more" on busy days. Tapping an event opens it; tapping a day opens that week in the week view. The Calendars menu applies to both views
* the calendar fetches whatever range is on screen (a whole month in month view) instead of always one week, and refreshes that range after edits
* calendars are fetched in parallel instead of one after another, and a slow response for a range you've already paged past can no longer overwrite the current one

# [1.38.0-mc7.10](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-13)

Fork changes (xxdragox/beacon):

* the Calendar tab's row of calendar pills is replaced by a "Calendars ▾" menu in the calendar toolbar: every calendar with its color and a checkbox (hidden ones included, so they can be turned back on — the pills dropped hidden calendars entirely), plus Show all / Hide all. Same saved setting as before

# [1.38.0-mc7.9](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-13)

Fork changes (xxdragox/beacon):

* remove the Calendar tab's sidebar (today's events + task list); the calendar uses the full width. Chores live on the Chores page and the dashboard

# [1.38.0-mc7.8](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-13)

Fork changes (xxdragox/beacon), scheduled chores (part 3):

* Chores page **Month** view: a calendar grid with each day's chores and a dot per person (filled when done, red when overdue or missed, hollow when upcoming); busy days show "+N more". Daily chores are hidden unless "Show daily chores" is ticked, so monthly and quarterly ones stand out. Tapping a day opens it in the Day view

# [1.38.0-mc7.7](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-13)

Fork changes (xxdragox/beacon), scheduled chores (part 2):

* Chores page **Week** view: a column per day (week start from Settings), a row per chore, a pill per person — solid when done, red when overdue or missed, faded when upcoming. Tap a pill to check off today's or overdue chores; on a shared chore, the pill you tap gets the credit. Tapping a day opens it in the Day view
* person filter on every Chores tab (Day, Week, Manage)

# [1.38.0-mc7.6](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-13)

Fork changes (xxdragox/beacon), scheduled chores (part 1):

* chores have a real schedule: chosen weekdays every N weeks, monthly on a day or the 1st–4th/last weekday every N months (quarterly, yearly…), N days/weeks/months after last done, or one time. Upstream's daily/weekly/once frequency was never acted on; old chores read as daily
* chores can be **shared**: done once by whichever assignee gets to it, instead of each assignee doing their own
* a missed chore stays **overdue** until it's done or its next occurrence replaces it; check-offs are limited to today and overdue (no back-filling)
* Chores page: **Day** view (today's and overdue chores per person, browse other days read-only) and **Manage** tab (every chore grouped Daily → Weekly → Every few weeks → Monthly → Quarterly → Yearly → One time, with a schedule picker and presets)
* dashboard Tasks card, Calendar sidebar and Focus view show only today's and overdue chores, with an "Overdue" tag; shared/open chores ask "Who did it?"
* fix chores checked off on the dashboard always crediting the first family member
* fix chore changes on one screen not showing on the others until a reload

# [1.38.0-mc7.5](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-13)

Fork changes (xxdragox/beacon):

* the clock/date/weather header sits in a band tinted with the theme's accent color, with the weather built in rather than in its own bubble

# [1.38.0-mc7.4](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-13)

Fork changes (xxdragox/beacon):

* dashboard cards in the main area and sidebar sit in bordered panels, matching the Settings page's groups, in every theme; the clock stays unboxed as the header
* cards with nothing to show (e.g. Menu with no meals today) stay invisible outside edit mode, and the sidebar's divider line is gone since the panels separate it

# [1.38.0-mc7.3](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-10)

Fork changes (xxdragox/beacon), editing iCloud calendar events:

* edit and delete events on iCloud calendars. Home Assistant's CalDAV integration can only create events, so when HA reports an update/delete as unsupported, the add-on server makes the change on iCloud directly over CalDAV (new `icloud_username` / `icloud_app_password` options; the password stays server-side). HA calendar entities are matched to iCloud calendars by name.
* editing or deleting one occurrence of a recurring event changes only that occurrence (an override or an EXDATE), like Apple Calendar's "this event only"; the series is never rewritten from an occurrence
* writes use the event's ETag, so an edit made on another device in the meantime is reported instead of overwritten

# [1.38.0-mc7.2](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-10)

Fork changes (xxdragox/beacon), dashboard layout and meal plans:

* cards slide up to fill empty space instead of staying where they were dropped (GridStack `float: false`)
* grids switch to 12 columns below 1000px wide and 1 column below 600px instead of squeezing 24 columns; the saved layout is never overwritten by the narrower reflow, and edit mode always shows the full-width grid
* fix the compact layout (and screens under 768px) growing or shrinking card rows without end: rows there are now a fixed 48px instead of stretching to fill a region that has no fixed height
* fix blank bands between regions in the compact layout
* the main area and sidebar collapse when none of their cards show anything (e.g. a Menu card with no meal plan today), except in edit mode
* portrait screens wider than 768px stack the sidebar under the main area; the sidebar width and page spacing scale with the screen
* fix content-sized regions (compact layout, small screens) collapsing or overlapping: they keep their full height and the page scrolls
* meal plans from Mealie: Beacon reads HA's Mealie meal calendars (`calendar.mealie_*`) for the Menu cards and keeps them out of the family calendar
* new "Week Menu" dashboard card: today plus the next six days of meals, with an optional "Dinner only" setting
* Side, Dessert and Drink meal types (Mealie's), with icons
* fix the Menu card using the UTC date, which showed tomorrow's meals in the evening

# [1.38.0-mc7.1](https://github.com/xxdragox/beacon/compare/v1.38.0...main) (2026-10-10)

Fork changes (xxdragox/beacon):

* remove family member emoji avatars everywhere (calendar dashboard, focus view, chores, leaderboard, task checklist, settings); chore cards show a member-colored dot instead
* remove the avatar picker from the family member form

# [1.38.0](https://github.com/asachs01/beacon/compare/v1.37.0...v1.38.0) (2026-10-03)


### Features

* add browser configuration persistence toggle ([691d337](https://github.com/asachs01/beacon/commit/691d3377f0d1f9200ab3600a29b48a35381b19fa))

# [1.37.0](https://github.com/asachs01/beacon/compare/v1.36.0...v1.37.0) (2026-10-02)


### Bug Fixes

* respect Week Starts On setting in week calendar ([0815b24](https://github.com/asachs01/beacon/commit/0815b24e721d7a24529c6a987290f84b7b9c74b8))


### Features

* add i18n so the Language setting translates the UI ([d334f78](https://github.com/asachs01/beacon/commit/d334f78f3f91b75db969a87bb7ca31be44d68c5d))

# [1.36.0](https://github.com/asachs01/beacon/compare/v1.35.0...v1.36.0) (2026-09-19)


### Features

* allow unassigned chores kids can claim ([9b301b9](https://github.com/asachs01/beacon/commit/9b301b9dcdd3d1c6278f92a387db940de5fa6a3f))

# [1.35.0](https://github.com/asachs01/beacon/compare/v1.34.2...v1.35.0) (2026-09-19)


### Features

* configurable grocery list IDs and sidebar shopping card ([#39](https://github.com/asachs01/beacon/issues/39)) ([872878c](https://github.com/asachs01/beacon/commit/872878c61c4cc36594db080d6cab18a3472ba8c3)), closes [#32](https://github.com/asachs01/beacon/issues/32) [#26](https://github.com/asachs01/beacon/issues/26)

## [1.34.2](https://github.com/asachs01/beacon/compare/v1.34.1...v1.34.2) (2026-09-19)


### Bug Fixes

* refresh shared settings when the app becomes visible ([fab908e](https://github.com/asachs01/beacon/commit/fab908e953399c19283b2e056f3883ff3e03aaee))

## [1.34.1](https://github.com/asachs01/beacon/compare/v1.34.0...v1.34.1) (2026-09-19)


### Bug Fixes

* create recurring calendar events via HA WebSocket API ([ae02469](https://github.com/asachs01/beacon/commit/ae024697d75e41a473f368e6299351baea7e908d))
* hide permanently disabled calendars from FamilyFilter pills ([5590af9](https://github.com/asachs01/beacon/commit/5590af9d8680feaa91b7353eba5781133ae05bc6))
* honor default grocery list even without English keywords ([842ba5c](https://github.com/asachs01/beacon/commit/842ba5c0f5e9c0b13ffd7ef9c32d0e68cece6313))

# [1.34.0](https://github.com/asachs01/beacon/compare/v1.33.1...v1.34.0) (2026-09-10)


### Features

* add TaskMate multi-user task support with correct per-user completion state ([b743328](https://github.com/asachs01/beacon/commit/b743328d83011d22417cdba80e2bc7debef688e0)) — thanks [@peaches](https://github.com/peaches)
* share one Home Assistant poller across dashboard cards and roll back failed toggles ([d87d35d](https://github.com/asachs01/beacon/commit/d87d35d511e4105373677fe58e8091cd5c700535)) — thanks [@MrMEEE](https://github.com/MrMEEE)


### Bug Fixes

* fix hidden calendars in dashboard and sidebar ([c473544](https://github.com/asachs01/beacon/commit/c47354427a32a912b16b2eb8c2d5a470717a8066)) — thanks [@barmorebd](https://github.com/barmorebd)
* default HA_API_BASE to supervisor when not explicitly set ([b2549b8](https://github.com/asachs01/beacon/commit/b2549b8fb18608e5898ecf62dbf7fdc6e4e05449)) — thanks [@peaches](https://github.com/peaches)
* improve calendar color selection ([2d79307](https://github.com/asachs01/beacon/commit/2d793071eb27c5a153c08ca7a7ba8b50c05bb63f)) — thanks [@peaches](https://github.com/peaches)


### Documentation

* correct dev server port in README (5173, not 3000) ([da44004](https://github.com/asachs01/beacon/commit/da44004de0184fe53087f7f9803ef70cd97e83cc)) — thanks [@webbrain-one](https://github.com/webbrain-one)


### Contributors

Thanks to our external contributors for this release: [@peaches](https://github.com/peaches) (Anh-Kiet Ngo), [@MrMEEE](https://github.com/MrMEEE) (Martin Juhl), [@barmorebd](https://github.com/barmorebd), [@webbrain-one](https://github.com/webbrain-one) (WebBrain).

## [1.33.1](https://github.com/asachs01/beacon/compare/v1.33.0...v1.33.1) (2026-08-12)


### Bug Fixes

* chore assignee badges overlapping text on Calendar screen ([9c777f2](https://github.com/asachs01/beacon/commit/9c777f2308df9caae46ff6591e7dd23ef42f700e))

# [1.33.0](https://github.com/asachs01/beacon/compare/v1.32.8...v1.33.0) (2026-08-11)


### Features

* dedicated full-screen Chores view with per-member columns ([29de05a](https://github.com/asachs01/beacon/commit/29de05a382a7aa43b1bf30a0afa44dd7ca3240f3))

## [1.32.8](https://github.com/asachs01/beacon/compare/v1.32.7...v1.32.8) (2026-08-11)


### Bug Fixes

* all-day event dtend, calendar visibility persistence, chores toggle, assignee display ([2fe7cc3](https://github.com/asachs01/beacon/commit/2fe7cc3cce58cc72c748dcc38d0b4707e9fd7dd1))

## [1.32.7](https://github.com/asachs01/beacon/compare/v1.32.6...v1.32.7) (2026-08-10)


### Bug Fixes

* restore calendar event update/delete after HA moved them to WS-only commands ([69bbedb](https://github.com/asachs01/beacon/commit/69bbedba31bb28d2ecd56f039751ab0e4413ed3d))

## [1.32.6](https://github.com/asachs01/beacon/compare/v1.32.5...v1.32.6) (2026-08-09)


### Bug Fixes

* add chore edit/delete UI, assignee visibility, and dynamic version ([103ad44](https://github.com/asachs01/beacon/commit/103ad4438749aedec825226b3fba55b1f403717b)), closes [#1](https://github.com/asachs01/beacon/issues/1)
* resolve calendar default/colors and add multi-calendar family linking ([9836159](https://github.com/asachs01/beacon/commit/98361594663869fdf9682b583137d1efd0ab91a5)), closes [#1](https://github.com/asachs01/beacon/issues/1)
* resolve calendar event CRUD bugs (edit duplicates, end-time drift, dead deletes, dashboard edit) ([542812a](https://github.com/asachs01/beacon/commit/542812a4c549f3769812cb3bcc5164e3d561154a)), closes [#1](https://github.com/asachs01/beacon/issues/1)

## [1.32.5](https://github.com/asachs01/beacon/compare/v1.32.4...v1.32.5) (2026-08-03)


### Bug Fixes

* **build:** exclude test files from production tsc build ([#12](https://github.com/asachs01/beacon/issues/12)) ([1bbb873](https://github.com/asachs01/beacon/commit/1bbb8736e87d4f8607e21ea6c14d041a5f5174cd))

## [1.32.4](https://github.com/asachs01/beacon/compare/v1.32.3...v1.32.4) (2026-08-02)


### Bug Fixes

* **ci:** checkout the post-release commit in build-addon.yml, not the stale pre-bump sha ([17d2bf9](https://github.com/asachs01/beacon/commit/17d2bf9b6d235f89541fac78fbe167dcd9cccf6d))

## [1.32.3](https://github.com/asachs01/beacon/compare/v1.32.2...v1.32.3) (2026-08-02)


### Bug Fixes

* **docker:** add missing custom_intents/custom_sentences at repo root ([c14f854](https://github.com/asachs01/beacon/commit/c14f854a60033d0e2248b5f06f2cdfb769382585)), closes [#8](https://github.com/asachs01/beacon/issues/8) [#9](https://github.com/asachs01/beacon/issues/9) [8/#9](https://github.com/asachs01/beacon/issues/9)

## [1.32.2](https://github.com/asachs01/beacon/compare/v1.32.1...v1.32.2) (2026-08-02)


### Bug Fixes

* **ci:** correct workflow_call detection in build-addon.yml ([949b8bb](https://github.com/asachs01/beacon/commit/949b8bb8303c3ebd3a77a1ac27edcf80e5342a7d)), closes [#1](https://github.com/asachs01/beacon/issues/1)

## [1.32.1](https://github.com/asachs01/beacon/compare/v1.32.0...v1.32.1) (2026-08-02)


### Bug Fixes

* **dashboard:** render Family layout as vertical columns, not stacked rows ([bac3427](https://github.com/asachs01/beacon/commit/bac34279e5ba91b0b1e4194631f9eaed3e4ecdb5))

# [1.32.0](https://github.com/asachs01/beacon/compare/v1.31.0...v1.32.0) (2026-08-02)


### Bug Fixes

* **tokens:** wire the 10-role color tokens into real consumers ([fb9604c](https://github.com/asachs01/beacon/commit/fb9604c69c6402f232de3189ab10edb6d1fe5cac)), closes [#ef4444](https://github.com/asachs01/beacon/issues/ef4444) [#ef4444](https://github.com/asachs01/beacon/issues/ef4444) [#f59e0b](https://github.com/asachs01/beacon/issues/f59e0b)


### Features

* **icon:** ship simplified lighthouse icon system ([9cc1806](https://github.com/asachs01/beacon/commit/9cc1806fd0371322094377ab3081a44731478436))

# [1.31.0](https://github.com/asachs01/beacon/compare/v1.30.2...v1.31.0) (2026-07-05)


### Features

* implement classic dashboard layout preset ([b1b1758](https://github.com/asachs01/beacon/commit/b1b17586a042ea76ce5199578fe857bb98841760))

## [1.30.2](https://github.com/asachs01/beacon/compare/v1.30.1...v1.30.2) (2026-07-05)


### Bug Fixes

* bucket chore and routine completions by local day, not UTC ([3a8ff59](https://github.com/asachs01/beacon/commit/3a8ff593b599bec84be1870243e88e733ddfd00b))

## [1.30.1](https://github.com/asachs01/beacon/compare/v1.30.0...v1.30.1) (2026-07-05)


### Bug Fixes

* same-day chore dedup and kid display loading escape hatch ([abe6af6](https://github.com/asachs01/beacon/commit/abe6af672563016838d997881fa046df859c12fc))

# [1.30.0](https://github.com/asachs01/beacon/compare/v1.29.0...v1.30.0) (2026-07-05)


### Bug Fixes

* disable event notifications and permission prompt on kid displays ([d0206a1](https://github.com/asachs01/beacon/commit/d0206a16913070d2479cba967675893d620ad9ed))
* kid display copy-url fallback for non-secure origins ([9f0b4a0](https://github.com/asachs01/beacon/commit/9f0b4a0a7a055ff324b2ce128a7d8cf72c371f83))


### Features

* add focus mode resolution module ([c6bb811](https://github.com/asachs01/beacon/commit/c6bb8118019bc49f6f37b0e472f1b8b36aaaed0a))
* add FocusView kid display components ([64ecf96](https://github.com/asachs01/beacon/commit/64ecf966a0815bcd677c2967e71ef508f0b2b011))
* add kid display picker to display settings ([de4cfa9](https://github.com/asachs01/beacon/commit/de4cfa9b16185f345a468bd7189c829bd8089556))
* add routine editor to family settings ([d22db4b](https://github.com/asachs01/beacon/commit/d22db4bf4dfc1273871347488913cb3daac13813))
* add routine task completion records to family store ([e23f636](https://github.com/asachs01/beacon/commit/e23f636f304cb27245a54052d16740d2bf7ee7f4))
* add useRoutines hook ([d8cc28d](https://github.com/asachs01/beacon/commit/d8cc28d23a01724fe81ca91a1c1e7d14fe6c2ff1))
* wire kid display focus shell into App ([7e56e95](https://github.com/asachs01/beacon/commit/7e56e95f63224095e5a4243d0e468fb1093a9603))

# [1.29.0](https://github.com/asachs01/beacon/compare/v1.28.2...v1.29.0) (2026-06-18)


### Features

* week navigation, inline event details, and stacked dashboard ([919f5f5](https://github.com/asachs01/beacon/commit/919f5f5cb61188c8fe4503d756dbb09ecdb07145))

## [1.28.2](https://github.com/asachs01/beacon/compare/v1.28.1...v1.28.2) (2026-04-07)


### Bug Fixes

* ChoresView uses available width on large screens ([8956e4a](https://github.com/asachs01/beacon/commit/8956e4ad6c73d1aca831408a59ab819a34e219bf))

## [1.28.1](https://github.com/asachs01/beacon/compare/v1.28.0...v1.28.1) (2026-04-05)


### Bug Fixes

* use simpler emoji for All tab (ZWJ sequences break on some renderers) ([2ef46bc](https://github.com/asachs01/beacon/commit/2ef46bca2ff38b725795f9d849e418ccc9282915))

# [1.28.0](https://github.com/asachs01/beacon/compare/v1.27.0...v1.28.0) (2026-04-05)


### Features

* dedicated full-page ChoresView replacing slide-out panel ([a05b444](https://github.com/asachs01/beacon/commit/a05b444bd86fd592dc78f49c526c1aa288b27c7c))

# [1.27.0](https://github.com/asachs01/beacon/compare/v1.26.0...v1.27.0) (2026-04-05)


### Features

* add Streamable HTTP transport to MCP server ([373e37d](https://github.com/asachs01/beacon/commit/373e37dc61a32843481f3ad152e26ec1e830d59d))

# [1.26.0](https://github.com/asachs01/beacon/compare/v1.25.0...v1.26.0) (2026-04-04)


### Features

* multi-tap counter for repeatable chores ([48b15e0](https://github.com/asachs01/beacon/commit/48b15e0366364d88fcd8f215b56d880f04e94e9b))

# [1.25.0](https://github.com/asachs01/beacon/compare/v1.24.5...v1.25.0) (2026-04-04)


### Features

* chore payout ledger with auto-generated parent chores ([ad8b38d](https://github.com/asachs01/beacon/commit/ad8b38d2705cd096de8ce191dac728163e7ac38d))

## [1.24.5](https://github.com/asachs01/beacon/compare/v1.24.4...v1.24.5) (2026-04-04)


### Bug Fixes

* chore value input lets you type freely ([d0b4d09](https://github.com/asachs01/beacon/commit/d0b4d0927aec377c2d23887953479e872225dff4))

## [1.24.4](https://github.com/asachs01/beacon/compare/v1.24.3...v1.24.4) (2026-04-04)


### Bug Fixes

* remove gap above mobile tab bar, use min-height for safe area ([c972bad](https://github.com/asachs01/beacon/commit/c972bad8c2b6297526be52b495ff0193b864d4d9))

## [1.24.3](https://github.com/asachs01/beacon/compare/v1.24.2...v1.24.3) (2026-04-04)


### Bug Fixes

* grow mobile tab bar height to include safe area inset ([805e5c3](https://github.com/asachs01/beacon/commit/805e5c3c4064fdc9dd25751b0b0cf49776ee45c9))

## [1.24.2](https://github.com/asachs01/beacon/compare/v1.24.1...v1.24.2) (2026-04-04)


### Bug Fixes

* add viewport-fit=cover for iOS safe area insets ([84ff7b3](https://github.com/asachs01/beacon/commit/84ff7b3a5047e907571c1d1ebacee1c4d4960b71))

## [1.24.1](https://github.com/asachs01/beacon/compare/v1.24.0...v1.24.1) (2026-04-04)


### Bug Fixes

* add safe area padding to mobile tab bar for iPhone home indicator ([f3a24a3](https://github.com/asachs01/beacon/commit/f3a24a38cf4c0a82110732de0d60f208eefb0f87))

# [1.24.0](https://github.com/asachs01/beacon/compare/v1.23.0...v1.24.0) (2026-04-04)


### Features

* photo screensaver with Google Photos (HA) + Immich support ([8049c79](https://github.com/asachs01/beacon/commit/8049c79bea73e2a6af9ab82e70205f5135a35171))

# [1.23.0](https://github.com/asachs01/beacon/compare/v1.22.0...v1.23.0) (2026-04-04)


### Features

* add max_completions support to MCP server ([a019187](https://github.com/asachs01/beacon/commit/a019187c8ec9f65d831266cf973e531a03ba0ea5))

# [1.22.0](https://github.com/asachs01/beacon/compare/v1.21.1...v1.22.0) (2026-04-04)


### Features

* max completions per chore frequency period ([b94a69f](https://github.com/asachs01/beacon/commit/b94a69f21167c2a6cdf68bd94cffb0842a79656c))

## [1.21.1](https://github.com/asachs01/beacon/compare/v1.21.0...v1.21.1) (2026-04-04)


### Bug Fixes

* mobile chore form scroll when keyboard is open ([ec34418](https://github.com/asachs01/beacon/commit/ec344189890dfb1976beef5a5f523137791897f3))

# [1.21.0](https://github.com/asachs01/beacon/compare/v1.20.1...v1.21.0) (2026-04-04)


### Features

* on-screen kiosk keyboard + Music Assistant search/browse/queue ([f1f2e60](https://github.com/asachs01/beacon/commit/f1f2e60cdda1ff32e7d0f7daab2a59c0802c98bb))

## [1.20.1](https://github.com/asachs01/beacon/compare/v1.20.0...v1.20.1) (2026-04-03)


### Bug Fixes

* use marketplace install for Beacon Claude plugin ([9b9f8b6](https://github.com/asachs01/beacon/commit/9b9f8b6aa5fa5e35efb96584a559f1146477ddf6))

# [1.20.0](https://github.com/asachs01/beacon/compare/v1.19.0...v1.20.0) (2026-04-03)


### Features

* add Claude Code plugin with skills and commands ([24cce9b](https://github.com/asachs01/beacon/commit/24cce9b860f47551c25504fc6011549ef3760fdf))

# [1.19.0](https://github.com/asachs01/beacon/compare/v1.18.0...v1.19.0) (2026-04-02)


### Bug Fixes

* FAB chore button opens chores panel, screensaver respects settings ([e03492d](https://github.com/asachs01/beacon/commit/e03492d6f70d25993c372afea5007880903a3ebb))


### Features

* add meal plan sync script for AnyList data ([7a2f18b](https://github.com/asachs01/beacon/commit/7a2f18ba0c9b9a908e7a2fcdf964a1f831df3b23))
* calendar-entity assignment for family members ([4b66c2e](https://github.com/asachs01/beacon/commit/4b66c2e8bfe52b71034e7ccf95192314225e8b29))
* configurable dashboard layout presets ([92e1dc7](https://github.com/asachs01/beacon/commit/92e1dc737aff9baa4820d6faead148e83e518470))
* MCP chore CRUD and family member tools ([b6d1706](https://github.com/asachs01/beacon/commit/b6d1706b952384aa87ddf6a4bd2232c29e700ef0))
* meal plan integration with dashboard display and MCP tools ([2c591bb](https://github.com/asachs01/beacon/commit/2c591bb56f8bc1a4f7618be7015d4aee1803ce7b))
* per-family-member dashboard with calendar columns ([e836365](https://github.com/asachs01/beacon/commit/e836365f0f27208b86d5da136f138f6c671226bc))
* two-column calendar view with sidebar for tasks and events ([fad959f](https://github.com/asachs01/beacon/commit/fad959f3e257910a63320d16776d5299e3402378))

# [1.18.0](https://github.com/asachs01/beacon/compare/v1.17.3...v1.18.0) (2026-04-02)


### Features

* two-column calendar layout + meal plan view ([5eacf61](https://github.com/asachs01/beacon/commit/5eacf61cde61df28d3fec11b6b5cbcdcbfc21a9d))

## [1.17.3](https://github.com/asachs01/beacon/compare/v1.17.2...v1.17.3) (2026-04-02)


### Bug Fixes

* FAB chore button opens panel + screensaver reads settings ([a847278](https://github.com/asachs01/beacon/commit/a8472780dc387553ce6ebc4fcbef8ba81d96622b))

## [1.17.2](https://github.com/asachs01/beacon/compare/v1.17.1...v1.17.2) (2026-03-31)


### Bug Fixes

* FAB uses theme accent color, scales up on large displays ([73b2350](https://github.com/asachs01/beacon/commit/73b2350a3bfd9bfdf1f4cd433e7655c34547f26a))

## [1.17.1](https://github.com/asachs01/beacon/compare/v1.17.0...v1.17.1) (2026-03-31)


### Bug Fixes

* dashboard equal thirds layout, weather moved to clock column ([870c13d](https://github.com/asachs01/beacon/commit/870c13d0fd4d1b5bed6fca308431017300682203))

# [1.17.0](https://github.com/asachs01/beacon/compare/v1.16.0...v1.17.0) (2026-03-31)


### Features

* add video featurette recording script with demo data anonymization ([02572b2](https://github.com/asachs01/beacon/commit/02572b2fd38a1375c8f1b4a1687426ab80059921))

# [1.16.0](https://github.com/asachs01/beacon/compare/v1.15.0...v1.16.0) (2026-03-30)


### Features

* hourly forecast detail when tapping a day in weather view ([862eca2](https://github.com/asachs01/beacon/commit/862eca2786b753f13f8655aecde4d3eef2c7792a))

# [1.15.0](https://github.com/asachs01/beacon/compare/v1.14.0...v1.15.0) (2026-03-30)


### Features

* rename Midnight → Beacon Dark, Midnight Light → Beacon Light ([6e62124](https://github.com/asachs01/beacon/commit/6e6212432f99fc94a5d2a264343e4738750b2c45)), closes [#0f172a](https://github.com/asachs01/beacon/issues/0f172a) [#f59e0b](https://github.com/asachs01/beacon/issues/f59e0b) [#f8fafc](https://github.com/asachs01/beacon/issues/f8fafc)

# [1.14.0](https://github.com/asachs01/beacon/compare/v1.13.0...v1.14.0) (2026-03-30)


### Features

* server-first data sync — all devices share same data ([831b344](https://github.com/asachs01/beacon/commit/831b344bedbb592d42a1d78a9597e0544b922b5d))

# [1.13.0](https://github.com/asachs01/beacon/compare/v1.12.0...v1.13.0) (2026-03-30)


### Features

* timer beep loops until dismissed, multiple sound options ([8fbb492](https://github.com/asachs01/beacon/commit/8fbb492146671f1f5b4af1360da0bf629410c7b7))

# [1.12.0](https://github.com/asachs01/beacon/compare/v1.11.7...v1.12.0) (2026-03-30)


### Features

* multiple simultaneous named timers ([6c5e356](https://github.com/asachs01/beacon/commit/6c5e356e09c4b44a99520641d7a182aa7d8f3cd8))

## [1.11.7](https://github.com/asachs01/beacon/compare/v1.11.6...v1.11.7) (2026-03-30)


### Bug Fixes

* improve text contrast — darken --text-muted and --text-secondary ([f36c3f3](https://github.com/asachs01/beacon/commit/f36c3f371e6cedd02980a9b503a51f014d483e3c)), closes [#9ca3af](https://github.com/asachs01/beacon/issues/9ca3af) [#6b7280](https://github.com/asachs01/beacon/issues/6b7280) [#6b7280](https://github.com/asachs01/beacon/issues/6b7280) [#4b5563](https://github.com/asachs01/beacon/issues/4b5563)

## [1.11.6](https://github.com/asachs01/beacon/compare/v1.11.5...v1.11.6) (2026-03-30)


### Bug Fixes

* all-day events align with calendar day columns ([07563f4](https://github.com/asachs01/beacon/commit/07563f44fdb13296ff8bf1e2fee2367abb8bc693))

## [1.11.5](https://github.com/asachs01/beacon/compare/v1.11.4...v1.11.5) (2026-03-30)


### Bug Fixes

* synchronous server restore prevents settings/family data loss ([ec5d547](https://github.com/asachs01/beacon/commit/ec5d547d3064f02fb751545cefcd4ebfc44d86d0))

## [1.11.4](https://github.com/asachs01/beacon/compare/v1.11.3...v1.11.4) (2026-03-30)


### Bug Fixes

* define missing CSS vars, music empty state, touch target sizes ([e240dd7](https://github.com/asachs01/beacon/commit/e240dd7665800b4645cec134f73594a8f49c358f))

## [1.11.3](https://github.com/asachs01/beacon/compare/v1.11.2...v1.11.3) (2026-03-30)


### Bug Fixes

* path traversal, shell injection, body limits, async I/O, auth ([6e8c672](https://github.com/asachs01/beacon/commit/6e8c672664e5b5ed376b5e019e03b77104689144))

## [1.11.2](https://github.com/asachs01/beacon/compare/v1.11.1...v1.11.2) (2026-03-29)


### Bug Fixes

* chores/leaderboard panels close on view change, compact mobile weather ([78a4df4](https://github.com/asachs01/beacon/commit/78a4df4fc1388d69e26f7ea8694b8c990280e2ac))

## [1.11.1](https://github.com/asachs01/beacon/compare/v1.11.0...v1.11.1) (2026-03-29)


### Bug Fixes

* weather view and forecast auto-discover entity on 404 ([4b6f937](https://github.com/asachs01/beacon/commit/4b6f937bdcdf76b61906295e5e9f7076c0d2c8e8))

# [1.11.0](https://github.com/asachs01/beacon/compare/v1.10.7...v1.11.0) (2026-03-29)


### Features

* weather forecast view and calendar day weather headers ([4eebe69](https://github.com/asachs01/beacon/commit/4eebe6965f5309d96b542ea18f97e20e44690330))

## [1.10.7](https://github.com/asachs01/beacon/compare/v1.10.6...v1.10.7) (2026-03-29)


### Bug Fixes

* weather works via REST proxy, auto-discovers weather entity ([496d0f8](https://github.com/asachs01/beacon/commit/496d0f89d8b0c75e8625b30d5476f59684dba699))

## [1.10.6](https://github.com/asachs01/beacon/compare/v1.10.5...v1.10.6) (2026-03-29)


### Bug Fixes

* deduplicate media players, prefer device_class entity for controls ([4d0b587](https://github.com/asachs01/beacon/commit/4d0b58780279bde3993403ac594899ff7b7fff30))

## [1.10.5](https://github.com/asachs01/beacon/compare/v1.10.4...v1.10.5) (2026-03-29)


### Bug Fixes

* media control fallback chain includes toggle for TV integrations ([bfa780f](https://github.com/asachs01/beacon/commit/bfa780fabc333090f666b5fe71bb94b91db0b44d))

## [1.10.4](https://github.com/asachs01/beacon/compare/v1.10.3...v1.10.4) (2026-03-29)


### Bug Fixes

* Now Playing bar fixed to bottom on mobile, flush with tab bar ([8dd4edb](https://github.com/asachs01/beacon/commit/8dd4edb64c6aa9e574394623d31aa508bb4bf446))

## [1.10.3](https://github.com/asachs01/beacon/compare/v1.10.2...v1.10.3) (2026-03-29)


### Bug Fixes

* media controls fallback to media_play_pause, mobile layout height ([fe66dc8](https://github.com/asachs01/beacon/commit/fe66dc87e8b998c7d979c2fbd33c640a888143da))

## [1.10.2](https://github.com/asachs01/beacon/compare/v1.10.1...v1.10.2) (2026-03-29)


### Bug Fixes

* mobile dashboard layout — no overlap, constrained events, better sizing ([008103d](https://github.com/asachs01/beacon/commit/008103df3400944c2ec23694bf7f7124fd5a6bdd))

## [1.10.1](https://github.com/asachs01/beacon/compare/v1.10.0...v1.10.1) (2026-03-29)


### Bug Fixes

* hide completed tasks from dashboard, only show pending items ([123bb34](https://github.com/asachs01/beacon/commit/123bb342a554bb8a4cab60148e44625edbb663cc))

# [1.10.0](https://github.com/asachs01/beacon/compare/v1.9.0...v1.10.0) (2026-03-29)


### Features

* voice control, MCP server, HA custom sentences + code cleanup ([03b7133](https://github.com/asachs01/beacon/commit/03b7133d390cf8f8dee496a34cada8056f0e243d))

## [Unreleased]

### Added

* HA custom sentences and intent handlers for voice control of Beacon features
* Voice commands: add to lists, complete chores, check calendar, navigate views, set timers, query grocery/chore status
* Auto-install of voice intents into HA config on add-on startup
* Install script at `scripts/install-voice-intents.sh` for manual deployment

## [1.8.1](https://github.com/asachs01/beacon/compare/v1.8.0...v1.8.1) (2026-03-29)


### Bug Fixes

* service calls via dedicated endpoint, show app name in music view ([27410ce](https://github.com/asachs01/beacon/commit/27410cea87029a5f32126d77b95f304423076606))

# [1.8.0](https://github.com/asachs01/beacon/compare/v1.7.1...v1.8.0) (2026-03-29)


### Features

* dashboard shows todo items from HA lists, music works via REST ([513f748](https://github.com/asachs01/beacon/commit/513f748faed1f40a9eadbff7edfa7f591aacfcd1))

## [1.7.1](https://github.com/asachs01/beacon/compare/v1.7.0...v1.7.1) (2026-03-29)


### Bug Fixes

* music player works via REST API proxy (no WebSocket required) ([71f8f9c](https://github.com/asachs01/beacon/commit/71f8f9c209ec744c971c80d997c95ac3a05eb14b))

# [1.7.0](https://github.com/asachs01/beacon/compare/v1.6.0...v1.7.0) (2026-03-29)


### Features

* expand avatar emojis (150+) and color palette (20 colors) ([64c6c8f](https://github.com/asachs01/beacon/commit/64c6c8f9d461961ad3b4ef70012f3402b2cc0fc2))

# [1.6.0](https://github.com/asachs01/beacon/compare/v1.5.0...v1.6.0) (2026-03-29)


### Features

* server-side data persistence for family, settings, chores ([8bf3391](https://github.com/asachs01/beacon/commit/8bf3391b2e2950cb24f99ded23311bed7069f37a))

# [1.5.0](https://github.com/asachs01/beacon/compare/v1.4.4...v1.5.0) (2026-03-29)


### Features

* separate Lists and Tasks views with auto-categorization ([136ddc6](https://github.com/asachs01/beacon/commit/136ddc60120776d102b314b92dd972e8839a2728))

## [1.4.4](https://github.com/asachs01/beacon/compare/v1.4.3...v1.4.4) (2026-03-29)


### Bug Fixes

* route API calls through ingress path in add-on proxy mode ([2ef91e1](https://github.com/asachs01/beacon/commit/2ef91e16ca74211a5bbc79caecdbf12be5c5254a))

## [1.4.3](https://github.com/asachs01/beacon/compare/v1.4.2...v1.4.3) (2026-03-29)


### Bug Fixes

* use relative path for runtime-config.js (fixes ingress 404) ([ddf29f2](https://github.com/asachs01/beacon/commit/ddf29f28ad79541304b43773999b348b767d2ca7))

## [1.4.2](https://github.com/asachs01/beacon/compare/v1.4.1...v1.4.2) (2026-03-29)


### Bug Fixes

* calendar/lists work via API proxy without WebSocket or user token ([9840db4](https://github.com/asachs01/beacon/commit/9840db4d7415519b01791a7fa5719c682d0d1913))

## [1.4.1](https://github.com/asachs01/beacon/compare/v1.4.0...v1.4.1) (2026-03-29)


### Bug Fixes

* show calendar filter pill names on mobile instead of dot-only ([f2f19fe](https://github.com/asachs01/beacon/commit/f2f19feb96e1718ac6fe54ddad319b97c2d63d46))

# [1.4.0](https://github.com/asachs01/beacon/compare/v1.3.1...v1.4.0) (2026-03-29)


### Features

* add-on API proxy — zero-config HA connection ([e16dbf5](https://github.com/asachs01/beacon/commit/e16dbf5c3e42d6d65db2e7cb0e04e4131aebec8e))

## [1.3.1](https://github.com/asachs01/beacon/compare/v1.3.0...v1.3.1) (2026-03-29)


### Bug Fixes

* calendar layout whitespace and add-on auth/URL resolution ([0daec9f](https://github.com/asachs01/beacon/commit/0daec9f94b89b51b55926f5781e7a426fa3c7430))

# [1.3.0](https://github.com/asachs01/beacon/compare/v1.2.1...v1.3.0) (2026-03-29)


### Bug Fixes

* release workflow — upgrade to Node 22, fix sed for Linux, enable git credentials ([e6e1cac](https://github.com/asachs01/beacon/commit/e6e1caca4ef781efe94413879b8e35b5d5f194f3))


### Features

* standalone mode with local calendar/tasks, fix theme flash and calendar loading ([36609d2](https://github.com/asachs01/beacon/commit/36609d297e0ec9e3ca43eb48fb82c600b8b8d165))

# Changelog

## Unreleased

### New
- Built-in local task lists (To-Do, Shopping List) that work without any HA integration
- Built-in local calendar ("Beacon") for standalone event management
- Both local and HA-powered lists/calendars can be used side by side

### Fixed
- Theme no longer flashes to Skylight default on page load — applied before first paint
- Theme now stays active across all views (was previously only applied when visiting Settings)
- Calendar events load reliably on startup (fixed stale closure in calendar fetch)
- Leaderboard panel no longer peeks out when sidebar is positioned on the left
- Dashboard now correctly shows today's all-day events (timezone normalization fix)
- Grocery/todo lists show local lists immediately even without HA connection

## 1.2.0

### New
- Grocery lists now work with AnyList and HA Shopping List
- Onboarding wizard for standalone app setup
- Native iOS and Android app support via Capacitor
- Keyboard shortcuts: press 1-9 to switch views
- Now Playing bar shows track progress
- Smooth transitions between views

### Improved
- Calendar events that overlap now display side-by-side
- Current time indicator updates in real time
- Screensaver clock moves smoothly instead of jumping
- Better empty states throughout the app
- Mobile tab bar has an active indicator
- Accessibility: respects reduced motion preferences

### Fixed
- Grocery view now properly fetches items from HA
- Connection handling in HA ingress mode
- Event text readable on all themes
- Layout issues on mobile

## 1.0.0

### New
- Weekly calendar with drag-to-reschedule
- Dashboard with clock, weather, and daily overview
- 7 color themes with auto dark mode
- Family member management
- Chore tracking with streaks and leaderboard
- AnyList and Grocy grocery integration
- Music Assistant controls and Now Playing bar
- Photo frame slideshow
- Timer and countdown widgets
- Screen saver with floating clock
