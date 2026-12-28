# Vencord to Sunbird

A desktop [Sunbird](https://sunbird.tools/) plugin for moving your [Vencord](https://github.com/Vendicated/Vencord) plugin setup over to Discord Phoenix. Feed it a Vencord settings backup and it gives you a `sunbird-plugins.json` file ready to import.

> [!NOTE]
> Unofficial plugin built with AI help and not reviewed by Sunbird's maintainers. Your backup stays on your device-nothing gets uploaded to Discord.

## Quick Start

1. Make sure you already have [Sunbird](https://sunbird.tools/) installed on desktop.
2. In **Settings → Sunbird → Plugins**, add `vencord-to-sunbird.js` either:
   - **By URL:** `https://raw.githubusercontent.com/szczurey/vencord-to-sunbird/main/vencord-to-sunbird.js`
   - **From file:** download [vencord-to-sunbird.js](vencord-to-sunbird.js) and pick it locally.
3. Enable the plugin.
4. Type `/vtsc` in any chat to open Discord's local file picker and choose your `vencord-settings-backup-*.json`.
5. A floating window pops up with your results and automatically copies the JSON to your clipboard.
6. Use **Save .json** to write `sunbird-plugins.json` straight to disk, or reopen the window later with `/vtsc-ui` (or **Open converter** in settings).
7. Head to **Settings → Sunbird → Plugins → Import Plugin List** and import the file.

You can also paste JSON into the **Vencord backup JSON (fallback)** field in settings, press Enter so Sunbird saves it, and click **Convert pasted backup**.

## What Converts

- **Plugin catalog:** 108 official Sunbird plugins (95 built-in + 13 from `plugins.sunbird.tools`).
- **Vencord mappings:** 79 official `Vendicated/Vencord` plugins only (no Equicord, local, or third-party forks).
- **Settings carried over:** `AnonymiseFileNames`, `BetterFolders`, `CustomIdle`, `FakeNitro`, `FakeProfileThemes`, `FxTwitter`, `ImageZoom`, `MessageLogger` (with `logDeletedAttachments`), `NoTrack`, `NoTypingAnimation`, `NotificationVolume`, `PlatformIndicators`, `ServerListIndicators`, `ShowTimeoutDuration`, `SilentTyping`, and `Translate`.
- **Panel views:** switch between Summary, Converted, Skipped, and raw Output JSON.
- **Live switches:** toggle **Include disabled plugins** and **Catalog plugins only** to re-run instantly.

## Permissions

- **`files`** — only used when you click **Save .json**.

## A Few Things to Know

- Desktop only.
- Sunbird doesn't expose drag-and-drop for custom JS panels, so `/vtsc` is the closest way to load a file directly.
- Settings that don't have a verified Sunbird equivalent are left out and listed under **Skipped** instead of guessed.
- The **Edit Code** button on the plugin page is added by Sunbird for every JS plugin and can't be removed from plugin code.
- The plugin catalog and mappings are bundled as a snapshot; newly added plugins in either project won't show up until this file is updated.
- Tested on Windows against Sunbird's runtime API and real Vencord backups.

## License

Released under the [MIT License](LICENSE). Not affiliated with Discord, Sunbird, or Vencord.

