# Cirra

Cirra is an Android-first messaging prototype for the cross-platform development course. The 20 screens use React Native, TypeScript, Expo and Expo Router. The Android reference is Telegram. Cirra uses its own layout and identity with a blue default accent. All contacts and messages are fictional. The Telegram mark on the introduction screen comes from the bundled FontAwesome icon set and identifies the design reference. This student project is independent of Telegram.

## Run the demo

From a terminal in this folder:

~~~sh
npm ci
npx expo start
~~~

Use a development environment compatible with Expo SDK 54. On an Android device, scan the terminal QR code with a compatible Expo Go client. On an Android emulator, start the emulator and press **a** in the terminal. If your installed Expo Go client uses a different SDK, use a compatible Android client or run a local native build with Android Studio configured and `npx expo run:android`. For a desktop preview, run `npm run web`.

On **Phone number**, select Jordan and enter **790000000**. Enter **123456** to open the chats. Try a wrong code first to see the validation message. The number and code are demo inputs. Messages, preferences and newly created groups and channels are held in memory for the current session.

## Screen map

| # | Screen | Expo Router file |
|---|---|---|
| 01 | Welcome | app/index.tsx |
| 02 | Phone Number | app/phone.tsx |
| 03 | Verification Code | app/verify.tsx |
| 04 | Chat List | app/chats.tsx |
| 05 | Global Search | app/search.tsx |
| 06 | Contacts | app/contacts.tsx |
| 07 | New Message | app/compose.tsx |
| 08 | Private Chat | app/chat.tsx |
| 09 | Contact Profile | app/profile.tsx |
| 10 | Shared Media | app/media.tsx |
| 11 | Media Viewer | app/viewer.tsx |
| 12 | Group Chat | app/group.tsx |
| 13 | Group Information | app/group-info.tsx |
| 14 | New Group — Select Members | app/members.tsx |
| 15 | New Group — Group Details | app/group-details.tsx |
| 16 | Channel Feed | app/channel.tsx |
| 17 | Channel Information | app/channel-info.tsx |
| 18 | New Channel | app/new-channel.tsx |
| 19 | Settings | app/settings.tsx |
| 20 | Chat Appearance | app/appearance.tsx |

The route files mount screen components from `src/`. `src/model.tsx` holds app state, sample data and the demo verification code. `src/ui.tsx` provides shared controls, typography and the reusable message bubble. The original sample illustrations are bundled under `assets/`.

## Video walkthrough

1. Start Messaging → switch country → enter a sample number and code → show the pinned, unread and muted examples. Search for “trail” in messages and “Studio” in chats. Open Contacts and Compose.
2. Open Lina’s chat, send a message, open her profile, inspect all three shared-media tabs, and open a thumbnail. Move to the next image and return.
3. Open Studio Club to show the seeded multi-person conversation. Open group information and its gallery. From Compose, create a group after searching and selecting members, then send a message and verify its title and member list. Open Campus Notes to show the two sample posts and reactions. Create a channel, then verify its title and description from the feed and information page. Toggle channel notifications.
4. Open Settings → Chat Appearance. Toggle Dark, choose an accent, and increase the message text size. Show each change on the sample conversation.
5. Open `MessageBubble` in `src/ui.tsx`. Show how the sender changes alignment, corner radius and read markers. Show the AI prompt and excerpt in [AI-USE.md](AI-USE.md), then explain in your own words any edits you actually made.

Type-check with `npm run typecheck`. To check bundling without a device, run `npx expo export --platform all`.


## Course references

Raed S. Rasheed, Modern React Native Development, chapters 1–18, course edition.

| Chapters | Applied in this prototype |
| --- | --- |
| 2–3 | Typed records, array filtering and mapping, props and conditional rendering |
| 4 and 12 | Shared session state in src/model.tsx, component state and hooks |
| 5–7 | Expo, core controls, StyleSheet, Flexbox and responsive sizing |
| 8 | Phone, code and group form validation |
| 9 | Expo Router stack and conversation IDs passed between routes |
| 10 | FlatList and stable message identifiers |
| 15 | Type checking and manual navigation checks |

The starting project already includes @expo/vector-icons. This revision uses its glyphs and the supplied PNG files. No runtime dependencies were added.

## Windows and submission checks

When updating an existing copy with matching package-lock.json, keep node_modules and replace app, src, assets and both Markdown files. Stop the old server first. Start from the project directory in PowerShell with `npx.cmd --no-install expo start --clear`. For a fresh checkout use `npm.cmd ci` first.

Record on a phone or emulator in your own voice. Use the five sections above. Start with a fresh session to show the unread badge. Check the GitHub repository and YouTube links in a signed-out browser before submission.
